import { fetchZohoRecords, hasZohoProxyConfig, ZOHO_MODULES } from "@/lib/zoho/client";

export const emptyDashboardData = {
  dateRange: {
    from: null,
    to: null,
    label: "This week",
  },
  notices: ["Zoho CRM is not connected. Dashboard data will appear after integration is configured."],
  kpis: {
    totalAdoptions: 0,
    pendingAdoptions: 0,
    newApplications: 0,
    totalRevenue: 0,
    puppiesAvailable: 0,
  },
  charts: {
    adoptionsOverTime: [],
    revenueOverTime: [],
    adoptionsByStage: [],
    pipeline: [],
  },
  tables: {
    puppyAvailability: [],
    upcomingPickupDelivery: [],
    tasks: [],
    recentActivity: [],
  },
  summaries: {
    payments: {
      totalRevenue: 0,
      depositsReceived: 0,
      balanceRemaining: 0,
      overdueAmounts: 0,
    },
    documents: {
      fullyExecuted: 0,
      pendingSignature: 0,
      notSent: 0,
      expired: 0,
    },
    communications: {
      inbound: 0,
      outbound: 0,
      autoReplies: 0,
      optOuts: 0,
    },
    sync: {
      zohoCrm: "Not connected",
      twilioVoice: "Not checked",
      portalSync: "Not checked",
      websiteSync: "Not checked",
      lastSyncAt: null,
    },
  },
};

export async function getDashboardData(dateRange = { label: "This week" }) {
  if (!hasZohoProxyConfig()) {
    return {
      ...emptyDashboardData,
      dateRange: { ...emptyDashboardData.dateRange, ...dateRange },
    };
  }

  const moduleRequests = {
    deals: fetchSafe(ZOHO_MODULES.ADOPTIONS),
    applications: fetchSafe(ZOHO_MODULES.APPLICATIONS),
    puppyApplications: fetchSafe(ZOHO_MODULES.PUPPY_APPLICATIONS),
    puppyApplicationsSwva: fetchSafe(ZOHO_MODULES.PUPPY_APPLICATIONS_SWVA),
    puppies: fetchSafe(ZOHO_MODULES.PUPPIES),
    payments: fetchSafe(ZOHO_MODULES.PAYMENTS),
    financePayments: fetchSafe(ZOHO_MODULES.FINANCE_PAYMENTS),
    tasks: fetchSafe(ZOHO_MODULES.TASKS),
    calls: fetchSafe(ZOHO_MODULES.CALLS),
    documents: fetchSafe(ZOHO_MODULES.DOCUMENTS),
    zohoSignDocuments: fetchSafe(ZOHO_MODULES.ZOHO_SIGN_DOCUMENTS),
    zohoSignEvents: fetchSafe(ZOHO_MODULES.ZOHO_SIGN_DOCUMENT_EVENTS),
    smoothMessages: fetchSafe(ZOHO_MODULES.SMOOTH_MESSAGES),
  };

  const results = await Promise.all(Object.values(moduleRequests));
  const keys = Object.keys(moduleRequests);
  const fetched = Object.fromEntries(keys.map((key, index) => [key, results[index].records]));
  const failedModules = keys.filter((key, index) => results[index].failed);

  return buildDashboardData(fetched, dateRange, failedModules);
}

async function fetchSafe(moduleApiName) {
  try {
    const records = await fetchZohoRecords(moduleApiName, { per_page: 200 });
    return { records, failed: false };
  } catch {
    return { records: [], failed: true };
  }
}

function buildDashboardData(records, dateRange, failedModules) {
  const deals = records.deals || [];
  const applicationRecords = [
    ...(records.applications || []),
    ...(records.puppyApplications || []),
    ...(records.puppyApplicationsSwva || []),
  ];
  const puppies = records.puppies || [];
  const paymentRecords = [...(records.payments || []), ...(records.financePayments || [])];

  const payments = calculatePayments(deals, paymentRecords);
  const communications = calculateCommunications(deals, records.calls || [], records.smoothMessages || []);

  return {
    ...emptyDashboardData,
    dateRange: { ...emptyDashboardData.dateRange, ...dateRange },
    notices: failedModules.length
      ? [`Some dashboard modules could not be loaded: ${failedModules.join(", ")}.`]
      : [],
    kpis: {
      totalAdoptions: deals.filter(isCurrentAdoption).length,
      pendingAdoptions: deals.filter(isPendingAdoption).length,
      newApplications: applicationRecords.length,
      totalRevenue: payments.totalRevenue,
      puppiesAvailable: puppies.filter(isAvailablePuppy).length,
    },
    charts: {
      adoptionsOverTime: groupActivityByDate(deals, applicationRecords),
      revenueOverTime: groupRevenueByPeriod(deals, paymentRecords),
      adoptionsByStage: groupByCount(deals, ["Stage", "Status"]),
      pipeline: groupByCount(deals, ["Stage", "Status", "Pipeline"]),
    },
    tables: {
      puppyAvailability: puppies.filter(isAvailablePuppy).map(mapPuppyRow),
      upcomingPickupDelivery: deals.filter(hasUpcomingPickup).map(mapPickupRow),
      tasks: (records.tasks || []).map(mapTaskRow),
      recentActivity: buildRecentActivity(records),
    },
    summaries: {
      payments,
      documents: calculateDocuments(records.documents || [], records.zohoSignDocuments || [], records.zohoSignEvents || []),
      communications,
      sync: {
        zohoCrm: "Connected",
        twilioVoice: records.calls?.length || records.smoothMessages?.length ? "Connected" : "Not checked",
        portalSync: "Not checked",
        websiteSync: "Not checked",
        lastSyncAt: null,
      },
    },
  };
}

function isCurrentAdoption(record) {
  const status = clean(record.Status).toLowerCase();
  return !["completed", "cancelled", "canceled", "lost"].includes(status);
}

function isPendingAdoption(record) {
  const values = [record.Stage, record.Status, record.Payment_Status, record.Pickup_Delivery_Status]
    .map((value) => clean(value).toLowerCase());
  return values.some((value) => value.includes("pending") || value.includes("scheduled") || value.includes("deposit"));
}

function isAvailablePuppy(record) {
  return clean(record.Status || record.Availability || record.Puppy_Status).toLowerCase().includes("available");
}

function calculatePayments(deals, paymentRecords) {
  if (paymentRecords.length) {
    const totalRevenue = sum(paymentRecords, ["Amount", "Payment_Amount", "Total"]);
    return {
      totalRevenue,
      depositsReceived: sum(paymentRecords, ["Deposit_Paid", "Deposit", "Amount"]),
      balanceRemaining: 0,
      overdueAmounts: sum(paymentRecords.filter((record) => clean(record.Status).toLowerCase().includes("overdue")), ["Amount", "Balance"]),
    };
  }

  return {
    totalRevenue: sum(deals, ["Deposit_Paid", "Amount_Price", "Amount"]),
    depositsReceived: sum(deals, ["Deposit_Paid"]),
    balanceRemaining: sum(deals, ["Balance_Remaining"]),
    overdueAmounts: 0,
  };
}

function calculateDocuments(documents, signDocuments, signEvents) {
  const allDocuments = [...documents, ...signDocuments, ...signEvents];
  return {
    fullyExecuted: countByStatus(allDocuments, ["executed", "signed", "completed"]),
    pendingSignature: countByStatus(allDocuments, ["pending"]),
    notSent: countByStatus(allDocuments, ["not sent", "draft"]),
    expired: countByStatus(allDocuments, ["expired"]),
  };
}

function calculateCommunications(deals, calls, smoothMessages) {
  return {
    inbound: sum(deals, ["twiliosmsextension0__Num_Inbound_Twilio_Messages"]) + calls.filter((record) => clean(record.Call_Type).toLowerCase().includes("inbound")).length,
    outbound: sum(deals, ["twiliosmsextension0__Num_Outbound_Twilio_Messages"]) + calls.filter((record) => clean(record.Call_Type).toLowerCase().includes("outbound")).length + smoothMessages.length,
    autoReplies: deals.filter((record) => record.twiliosmsextension0__Twilio_Auto_Responders_Enabled === true).length,
    optOuts: deals.filter((record) => record.twiliosmsextension0__Twilio_SMS_Message_Opt_Out === true).length,
  };
}

function groupByCount(records, fields) {
  const map = new Map();
  records.forEach((record) => {
    const label = fields.map((field) => clean(record[field])).find(Boolean);
    if (!label) return;
    map.set(label, (map.get(label) || 0) + 1);
  });
  return Array.from(map.entries()).map(([label, count]) => ({ label, count }));
}

function groupActivityByDate(deals, applications) {
  const map = new Map();
  deals.forEach((record) => addDateCount(map, record.Closing_Date || record.Created_Time, "adoptions"));
  applications.forEach((record) => addDateCount(map, record.Created_Time || record.Submitted_At, "applications"));
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, counts]) => ({ date, adoptions: counts.adoptions || 0, applications: counts.applications || 0 }));
}

function groupRevenueByPeriod(deals, payments) {
  const map = new Map();
  const source = payments.length ? payments : deals;
  source.forEach((record) => {
    const date = formatPeriod(record.Payment_Date || record.Closing_Date || record.Created_Time);
    if (!date) return;
    map.set(date, (map.get(date) || 0) + firstNumber(record, ["Amount", "Payment_Amount", "Deposit_Paid", "Amount_Price"]));
  });
  return Array.from(map.entries()).map(([period, revenue]) => ({ period, revenue }));
}

function buildRecentActivity(records) {
  const items = [
    ...(records.calls || []).map((record) => activity("Call logged", record.Subject || record.Call_Type, record.Created_Time)),
    ...(records.tasks || []).map((record) => activity("Task updated", record.Subject, record.Modified_Time || record.Created_Time)),
    ...(records.deals || []).map((record) => activity("Adoption updated", record.Deal_Name, record.Modified_Time || record.Created_Time)),
    ...(records.zohoSignEvents || []).map((record) => activity("Document event", record.Name || record.Event_Type, record.Created_Time)),
    ...(records.smoothMessages || []).map((record) => activity("Message sent", record.Name || record.Subject, record.Created_Time)),
  ].filter((item) => item.title || item.description);

  return items
    .sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0))
    .slice(0, 8);
}

function mapPuppyRow(record) {
  return {
    id: clean(record.id),
    puppy: clean(record.Name || record.Puppy_Name),
    breed: clean(record.Breed),
    dob: clean(record.DOB || record.Date_of_Birth),
    price: firstNumber(record, ["Price", "Amount_Price", "Amount"]),
    status: clean(record.Status || record.Availability || record.Puppy_Status),
  };
}

function hasUpcomingPickup(record) {
  return Boolean(record.Scheduled_Pickup_Delivery_Time);
}

function mapPickupRow(record) {
  return {
    adoption: clean(record.Deal_Name),
    buyer: clean(record.Contact_Name?.name || record.Contact_Name),
    puppy: clean(record.Piuppy?.name || record.Piuppy),
    dateTime: clean(record.Scheduled_Pickup_Delivery_Time),
    status: clean(record.Pickup_Delivery_Status),
    balanceCleared: record.Balance_Cleared_For_Pickup === true,
  };
}

function mapTaskRow(record) {
  return {
    title: clean(record.Subject),
    dueDate: clean(record.Due_Date),
    priority: clean(record.Priority),
    relatedRecord: clean(record.What_Id?.name || record.Who_Id?.name),
  };
}

function activity(title, description, timestamp) {
  return { title: clean(title), description: clean(description), timestamp: clean(timestamp) };
}

function addDateCount(map, value, key) {
  const date = toDateKey(value);
  if (!date) return;
  const current = map.get(date) || {};
  current[key] = (current[key] || 0) + 1;
  map.set(date, current);
}

function formatPeriod(value) {
  return toDateKey(value);
}

function toDateKey(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
}

function countByStatus(records, statuses) {
  return records.filter((record) => {
    const status = clean(record.Status || record.Document_Status || record.Event_Type).toLowerCase();
    return statuses.some((value) => status.includes(value));
  }).length;
}

function sum(records, fields) {
  return records.reduce((total, record) => total + firstNumber(record, fields), 0);
}

function firstNumber(record, fields) {
  const value = fields.map((field) => record[field]).find((entry) => entry !== undefined && entry !== null && entry !== "");
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function clean(value) {
  if (value === undefined || value === null || value === "") return "";
  return String(value);
}
