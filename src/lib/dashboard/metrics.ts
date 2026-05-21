import type { DashboardData, PickupDeliveryRow, PuppyAvailabilityRow, TaskRow } from "./types";
import type { ZohoRecord } from "../zoho/client";

export const emptyDashboardData: DashboardData = {
  dateRange: { label: "This week", from: null, to: null },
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

type DashboardRecordSets = {
  deals: ZohoRecord[];
  applications: ZohoRecord[];
  puppyApplications: ZohoRecord[];
  puppyApplicationsSwva: ZohoRecord[];
  puppies: ZohoRecord[];
  payments: ZohoRecord[];
  financePayments: ZohoRecord[];
  tasks: ZohoRecord[];
  calls: ZohoRecord[];
  documents: ZohoRecord[];
  zohoSignDocuments: ZohoRecord[];
  zohoSignRecipients: ZohoRecord[];
  zohoSignEvents: ZohoRecord[];
  smoothMessages: ZohoRecord[];
};

export function buildDashboardData(
  records: DashboardRecordSets,
  dateRange: DashboardData["dateRange"],
  failedModules: string[],
): DashboardData {
  const deals = records.deals;
  const applications = [
    ...records.applications,
    ...records.puppyApplications,
    ...records.puppyApplicationsSwva,
  ];
  const paymentRecords = [...records.payments, ...records.financePayments];
  const payments = calculatePayments(deals, paymentRecords);
  const stageCounts = groupByCount(deals, ["Stage", "Status"]);

  return {
    ...emptyDashboardData,
    dateRange,
    notices: failedModules.length
      ? [`Some dashboard modules could not be loaded: ${failedModules.join(", ")}.`]
      : [],
    kpis: {
      totalAdoptions: deals.filter(isCurrentAdoption).length,
      pendingAdoptions: deals.filter(isPendingAdoption).length,
      newApplications: applications.length,
      totalRevenue: payments.totalRevenue,
      puppiesAvailable: records.puppies.filter(isAvailablePuppy).length,
    },
    charts: {
      adoptionsOverTime: groupActivityByDate(deals, applications),
      revenueOverTime: groupRevenueByPeriod(deals, paymentRecords),
      adoptionsByStage: stageCounts,
      pipeline: withPercent(groupByCount(deals, ["Stage", "Status", "Pipeline"])),
    },
    tables: {
      puppyAvailability: records.puppies.filter(isAvailablePuppy).map(mapPuppyRow),
      upcomingPickupDelivery: deals.filter(hasUpcomingPickup).map(mapPickupRow),
      tasks: records.tasks.map(mapTaskRow),
      recentActivity: buildRecentActivity(records),
    },
    summaries: {
      payments,
      documents: calculateDocuments([
        ...records.documents,
        ...records.zohoSignDocuments,
        ...records.zohoSignRecipients,
        ...records.zohoSignEvents,
      ]),
      communications: calculateCommunications(deals, records.calls, records.smoothMessages),
      sync: {
        zohoCrm: "Connected",
        twilioVoice: records.calls.length || records.smoothMessages.length ? "Checked" : "Not checked",
        portalSync: "Not checked",
        websiteSync: "Not checked",
        lastSyncAt: latestTimestamp([...deals, ...records.puppies, ...paymentRecords]),
      },
    },
  };
}

function isCurrentAdoption(record: ZohoRecord) {
  const status = text(record.Status).toLowerCase();
  return !["completed", "cancelled", "canceled", "lost"].includes(status);
}

function isPendingAdoption(record: ZohoRecord) {
  const values = [record.Stage, record.Status, record.Payment_Status, record.Pickup_Delivery_Status]
    .map((value) => text(value).toLowerCase());
  return values.some((value) =>
    ["pending", "scheduled", "deposit", "documents", "pickup"].some((needle) => value.includes(needle)),
  );
}

function isAvailablePuppy(record: ZohoRecord) {
  return text(record.Status ?? record.Availability ?? record.Puppy_Status).toLowerCase().includes("available");
}

function calculatePayments(deals: ZohoRecord[], paymentRecords: ZohoRecord[]) {
  if (paymentRecords.length) {
    return {
      totalRevenue: sum(paymentRecords, ["Amount", "Payment_Amount", "Total", "Paid_Amount"]),
      depositsReceived: sum(paymentRecords, ["Deposit_Paid", "Deposit", "Amount"]),
      balanceRemaining: sum(paymentRecords, ["Balance", "Balance_Remaining"]),
      overdueAmounts: sum(
        paymentRecords.filter((record) => text(record.Status).toLowerCase().includes("overdue")),
        ["Amount", "Balance", "Balance_Remaining"],
      ),
    };
  }

  return {
    totalRevenue: sum(deals, ["Deposit_Paid", "Amount_Price", "Amount"]),
    depositsReceived: sum(deals, ["Deposit_Paid"]),
    balanceRemaining: sum(deals, ["Balance_Remaining"]),
    overdueAmounts: 0,
  };
}

function calculateDocuments(records: ZohoRecord[]) {
  return {
    fullyExecuted: countByStatus(records, ["executed", "signed", "completed"]),
    pendingSignature: countByStatus(records, ["pending"]),
    notSent: countByStatus(records, ["not sent", "draft"]),
    expired: countByStatus(records, ["expired"]),
  };
}

function calculateCommunications(deals: ZohoRecord[], calls: ZohoRecord[], smoothMessages: ZohoRecord[]) {
  return {
    inbound:
      sum(deals, ["twiliosmsextension0__Num_Inbound_Twilio_Messages"]) +
      calls.filter((record) => text(record.Call_Type).toLowerCase().includes("inbound")).length,
    outbound:
      sum(deals, ["twiliosmsextension0__Num_Outbound_Twilio_Messages"]) +
      calls.filter((record) => text(record.Call_Type).toLowerCase().includes("outbound")).length +
      smoothMessages.length,
    autoReplies: deals.filter((record) => toBoolean(record.twiliosmsextension0__Twilio_Auto_Responders_Enabled)).length,
    optOuts: deals.filter((record) => toBoolean(record.twiliosmsextension0__Twilio_SMS_Message_Opt_Out)).length,
  };
}

function groupByCount(records: ZohoRecord[], fields: string[]) {
  const counts = new Map<string, number>();
  records.forEach((record) => {
    const label = fields.map((field) => text(record[field])).find(Boolean);
    if (!label) return;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  });
  return Array.from(counts.entries()).map(([label, count]) => ({ label, count }));
}

function withPercent(rows: Array<{ label: string; count: number }>) {
  const total = rows.reduce((sumValue, row) => sumValue + row.count, 0);
  return rows.map((row) => ({
    ...row,
    percent: total ? Math.round((row.count / total) * 100) : undefined,
  }));
}

function groupActivityByDate(deals: ZohoRecord[], applications: ZohoRecord[]) {
  const map = new Map<string, { adoptions: number; applications: number }>();
  deals.forEach((record) => addDateCount(map, record.Closing_Date ?? record.Created_Time, "adoptions"));
  applications.forEach((record) => addDateCount(map, record.Submitted_At ?? record.Created_Time, "applications"));
  return Array.from(map.entries())
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([date, counts]) => ({ date, ...counts }));
}

function groupRevenueByPeriod(deals: ZohoRecord[], payments: ZohoRecord[]) {
  const map = new Map<string, number>();
  const source = payments.length ? payments : deals;
  source.forEach((record) => {
    const period = toDateKey(record.Payment_Date ?? record.Closing_Date ?? record.Created_Time);
    if (!period) return;
    map.set(period, (map.get(period) ?? 0) + firstNumber(record, ["Amount", "Payment_Amount", "Deposit_Paid", "Amount_Price"]));
  });
  return Array.from(map.entries()).map(([period, revenue]) => ({ period, revenue }));
}

function buildRecentActivity(records: DashboardRecordSets) {
  return [
    ...records.calls.map((record) => activity("Call logged", record.Subject ?? record.Call_Type, record.Created_Time)),
    ...records.tasks.map((record) => activity("Task updated", record.Subject, record.Modified_Time ?? record.Created_Time)),
    ...records.deals.map((record) => activity("Adoption updated", record.Deal_Name, record.Modified_Time ?? record.Created_Time)),
    ...records.applications.map((record) => activity("Application submitted", record.Name ?? record.Full_Name, record.Created_Time)),
    ...records.zohoSignEvents.map((record) => activity("Document event", record.Name ?? record.Event_Type, record.Created_Time)),
    ...records.smoothMessages.map((record) => activity("Message sent", record.Name ?? record.Subject, record.Created_Time)),
  ]
    .filter((item) => item.description || item.timestamp)
    .sort((first, second) => new Date(second.timestamp ?? 0).getTime() - new Date(first.timestamp ?? 0).getTime())
    .slice(0, 8);
}

function mapPuppyRow(record: ZohoRecord): PuppyAvailabilityRow {
  return {
    id: text(record.id) || null,
    puppy: text(record.Name ?? record.Puppy_Name) || null,
    breed: text(record.Breed) || null,
    dob: text(record.DOB ?? record.Date_of_Birth) || null,
    price: firstNumber(record, ["Price", "Amount_Price", "Amount"]),
    status: text(record.Status ?? record.Availability ?? record.Puppy_Status) || null,
  };
}

function hasUpcomingPickup(record: ZohoRecord) {
  const date = parseDate(record.Scheduled_Pickup_Delivery_Time);
  return Boolean(date && date.getTime() >= Date.now());
}

function mapPickupRow(record: ZohoRecord): PickupDeliveryRow {
  return {
    adoption: text(record.Deal_Name) || null,
    buyer: lookupName(record.Contact_Name),
    puppy: lookupName(record.Piuppy),
    dateTime: text(record.Scheduled_Pickup_Delivery_Time) || null,
    status: text(record.Pickup_Delivery_Status) || null,
    balanceCleared: nullableBoolean(record.Balance_Cleared_For_Pickup),
  };
}

function mapTaskRow(record: ZohoRecord): TaskRow {
  return {
    title: text(record.Subject) || null,
    dueDate: text(record.Due_Date) || null,
    priority: text(record.Priority) || null,
    relatedRecord: lookupName(record.What_Id) ?? lookupName(record.Who_Id),
  };
}

function activity(title: string, description: unknown, timestamp: unknown) {
  return { title, description: text(description) || null, timestamp: text(timestamp) || null };
}

function addDateCount(
  map: Map<string, { adoptions: number; applications: number }>,
  value: unknown,
  key: "adoptions" | "applications",
) {
  const date = toDateKey(value);
  if (!date) return;
  const current = map.get(date) ?? { adoptions: 0, applications: 0 };
  current[key] += 1;
  map.set(date, current);
}

function countByStatus(records: ZohoRecord[], statuses: string[]) {
  return records.filter((record) => {
    const status = text(record.Status ?? record.Document_Status ?? record.Event_Type).toLowerCase();
    return statuses.some((value) => status.includes(value));
  }).length;
}

function latestTimestamp(records: ZohoRecord[]) {
  const latest = records
    .map((record) => parseDate(record.Modified_Time ?? record.Created_Time ?? record.Last_Sync_At))
    .filter((date): date is Date => Boolean(date))
    .sort((first, second) => second.getTime() - first.getTime())[0];
  return latest ? latest.toISOString() : null;
}

function sum(records: ZohoRecord[], fields: string[]) {
  return records.reduce((total, record) => total + firstNumber(record, fields), 0);
}

function firstNumber(record: ZohoRecord, fields: string[]) {
  const raw = fields.map((field) => record[field]).find((value) => value !== undefined && value !== null && value !== "");
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

function toDateKey(value: unknown) {
  const date = parseDate(value);
  return date ? date.toISOString().slice(0, 10) : null;
}

function parseDate(value: unknown) {
  if (!value) return null;
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
}

function lookupName(value: unknown) {
  if (!value) return null;
  if (typeof value === "string") return value || null;
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    return text(record.name ?? record.Name ?? record.Full_Name) || null;
  }
  return null;
}

function nullableBoolean(value: unknown) {
  if (value === null || value === undefined || value === "") return null;
  return toBoolean(value);
}

function toBoolean(value: unknown) {
  if (typeof value === "boolean") return value;
  return ["true", "yes", "enabled", "1"].includes(String(value).toLowerCase());
}

function text(value: unknown) {
  if (value === undefined || value === null || value === "") return "";
  return String(value);
}
