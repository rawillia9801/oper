import { fetchZohoRecord, hasZohoProxyConfig, ZOHO_MODULES } from "./client";

const emptyLookup = { id: null, name: null };

export const demoAdoptionDetail = {
  id: "2412000001234567",
  dealName: "ADP-2025-0042",
  ownerName: "Sarah Johnson",
  createdAt: "2025-05-05",
  updatedAt: "2025-05-12",
  buyer: {
    id: "2412000007654321",
    name: "John & Emily Smith",
    phone: "(555) 123-4567",
    email: "john.smith@email.com",
    street: "123 Puppy Lane",
    city: "Phoenix",
    state: "AZ",
    zipCode: "85001",
    applicationStatus: "Approved",
    portalAccess: true,
  },
  puppy: {
    id: "PUP-2025-0017",
    name: "Max",
    breed: "Goldendoodle",
    sex: "Male",
    color: "Apricot",
    dob: "2025-02-15",
    status: "Reserved",
    imageUrl: null,
  },
  adoption: {
    stage: "Adoption",
    status: "Active",
    pipeline: "Adoptions",
    type: "Standard",
    portalAccess: true,
    closingDate: "2025-05-01",
    pickDate: "2025-05-25",
    nextStep: "Pickup & Final Payment",
    description: "Wonderful family. Two young children. Live in a house with a yard. Experienced dog owners.",
  },
  payment: {
    amountPrice: 2500,
    amount: 2500,
    adminFee: 150,
    depositPaid: 500,
    balanceRemaining: 1850,
    paymentStatus: "Deposit Paid",
    expectedRevenue: 2500,
    financingRecordName: null,
  },
  pickupDelivery: {
    type: "In-Person Pickup",
    status: "Scheduled",
    scheduledDateTime: "2025-05-25T10:00:00",
    notes: "Will bring carrier.",
    deliveryAddressConfirmed: true,
    balanceClearedForPickup: false,
    confirmationSent: true,
    reminderSent: false,
    requestedChange: false,
  },
  communications: {
    autoRespondersEnabled: true,
    conversationTeamAssigned: "Adoption Team",
    smsOptOut: false,
    lastRepliedAt: "2025-05-10",
    lastSentAt: "2025-05-12",
    inboundCount: 8,
    outboundCount: 12,
  },
  documents: [
    { label: "Application", status: "Uploaded" },
    { label: "Deposit Agreement", status: "Signed" },
    { label: "Health Guarantee", status: "Signed" },
    { label: "Bill of Sale", status: "Pending" },
    { label: "Pickup Confirmation", status: "Not Sent" },
    { label: "Photo ID", status: "Uploaded" },
  ],
  credit: {
    creditId: "CRED-998877",
    businessCreditId: null,
    businessName: null,
    employerIdentification: null,
    ssnLast4: "1234",
    socialLeadId: "SL-556677",
  },
  system: {
    createdBy: "Sarah Johnson",
    modifiedBy: "Sarah Johnson",
    connectedToName: "Max",
    connectedToId: "PUP-2025-0017",
    zohoRecordId: "2412000001234567",
    lastSyncAt: "2025-05-12T09:15:00",
    syncStatus: "Synced",
  },
};

export async function getAdoptionDetail(id) {
  if (!hasZohoProxyConfig()) {
    return import.meta.env.DEV ? demoAdoptionDetail : createEmptyAdoptionDetail(id);
  }

  const deal = await fetchZohoRecord(ZOHO_MODULES.ADOPTIONS, id);
  if (!deal) {
    return createEmptyAdoptionDetail(id);
  }

  const buyerLookup = normalizeLookup(deal.Contact_Name);
  const puppyLookup = normalizeLookup(deal.Piuppy);

  const [buyerRecord, puppyRecord] = await Promise.all([
    buyerLookup.id ? fetchZohoRecord(ZOHO_MODULES.BUYERS, buyerLookup.id).catch(() => null) : null,
    puppyLookup.id ? fetchZohoRecord(ZOHO_MODULES.PUPPIES, puppyLookup.id).catch(() => null) : null,
  ]);

  return mapDealToAdoptionDetail(deal, buyerRecord, puppyRecord);
}

export function mapDealToAdoptionDetail(record, buyerRecord = null, puppyRecord = null) {
  const buyerLookup = normalizeLookup(record.Contact_Name);
  const puppyLookup = normalizeLookup(record.Piuppy);
  const financingLookup = normalizeLookup(record.Financing_Record);
  const connectedLookup = normalizeLookup(record.Connected_To__s);

  return {
    id: String(record.id || ""),
    dealName: clean(record.Deal_Name),
    ownerName: normalizeLookup(record.Owner).name,
    createdAt: clean(record.Created_Time),
    updatedAt: clean(record.Modified_Time),
    buyer: {
      id: buyerLookup.id,
      name: clean(buyerLookup.name || buyerRecord?.Full_Name || buyerRecord?.Contact_Name),
      phone: clean(buyerRecord?.Phone || buyerRecord?.Mobile),
      email: clean(buyerRecord?.Email),
      street: clean(buyerRecord?.Mailing_Street || buyerRecord?.Street),
      city: clean(buyerRecord?.Mailing_City || buyerRecord?.City),
      state: clean(buyerRecord?.Mailing_State || buyerRecord?.State),
      zipCode: clean(buyerRecord?.Mailing_Zip || buyerRecord?.Zip_Code),
      applicationStatus: clean(buyerRecord?.Application_Status),
      portalAccess: toBoolean(record.Portal_Access ?? buyerRecord?.Portal_Access),
    },
    puppy: {
      id: puppyLookup.id,
      name: clean(puppyLookup.name || puppyRecord?.Name || puppyRecord?.Puppy_Name),
      breed: clean(puppyRecord?.Breed),
      sex: clean(puppyRecord?.Sex || puppyRecord?.Gender),
      color: clean(puppyRecord?.Color),
      dob: clean(puppyRecord?.DOB || puppyRecord?.Date_of_Birth),
      status: clean(puppyRecord?.Status),
      imageUrl: clean(puppyRecord?.Image_URL || puppyRecord?.Photo_URL),
    },
    adoption: {
      stage: clean(record.Stage),
      status: clean(record.Status),
      pipeline: clean(record.Pipeline || record.Pipelines),
      type: clean(record.Type),
      portalAccess: toBoolean(record.Portal_Access),
      closingDate: clean(record.Closing_Date),
      pickDate: clean(record.Pick_Date),
      nextStep: clean(record.Next_Step),
      description: clean(record.Description),
    },
    payment: {
      amountPrice: toNumber(record.Amount_Price),
      amount: toNumber(record.Amount),
      adminFee: toNumber(record.Admin_Fee),
      depositPaid: toNumber(record.Deposit_Paid),
      balanceRemaining: toNumber(record.Balance_Remaining),
      paymentStatus: clean(record.Payment_Status),
      expectedRevenue: toNumber(record.Expected_Revenue),
      financingRecordName: clean(financingLookup.name || record.Financing_Record),
    },
    pickupDelivery: {
      type: clean(record.Pickup_Delivery_Type),
      status: clean(record.Pickup_Delivery_Status),
      scheduledDateTime: clean(record.Scheduled_Pickup_Delivery_Time),
      notes: clean(record.Pickup_Delivery_Notes),
      deliveryAddressConfirmed: toBoolean(record.Delivery_Address_Confirmed),
      balanceClearedForPickup: toBoolean(record.Balance_Cleared_For_Pickup),
      confirmationSent: toBoolean(record.Pickup_Delivery_Confirmation_Sent),
      reminderSent: toBoolean(record.Pickup_Delivery_Reminder_Sent),
      requestedChange: toBoolean(record.Requested_Pickup_Delivery_Change),
    },
    communications: {
      autoRespondersEnabled: toBoolean(record.twiliosmsextension0__Twilio_Auto_Responders_Enabled),
      conversationTeamAssigned: clean(record.twiliosmsextension0__Smooth_Conversation_Team_Assigned),
      smsOptOut: toBoolean(record.twiliosmsextension0__Twilio_SMS_Message_Opt_Out),
      lastRepliedAt: clean(record.twiliosmsextension0__Last_Time_They_Replied_To_Twilio_Message),
      lastSentAt: clean(record.twiliosmsextension0__Last_Time_They_Sent_Us_a_Message),
      inboundCount: toNumber(record.twiliosmsextension0__Num_Inbound_Twilio_Messages),
      outboundCount: toNumber(record.twiliosmsextension0__Num_Outbound_Twilio_Messages),
    },
    documents: [],
    credit: {
      creditId: clean(record.creditdatadirect1__Credit_ID),
      businessCreditId: clean(record.creditdatadirect1__Business_Credit_ID),
      businessName: clean(record.creditdatadirect1__Business_Name),
      employerIdentification: clean(record.creditdatadirect1__Employer_Identification),
      ssnLast4: maskToLast4(record.creditdatadirect1__SSN),
      socialLeadId: clean(record.leadchain0__Social_Lead_ID),
    },
    system: {
      createdBy: normalizeLookup(record.Created_By).name,
      modifiedBy: normalizeLookup(record.Modified_By).name,
      connectedToName: clean(connectedLookup.name),
      connectedToId: clean(connectedLookup.id),
      zohoRecordId: String(record.id || ""),
      lastSyncAt: clean(record.Last_Sync_At),
      syncStatus: clean(record.Sync_Status),
    },
  };
}

function createEmptyAdoptionDetail(id) {
  return {
    id,
    dealName: id || null,
    ownerName: null,
    createdAt: null,
    updatedAt: null,
    buyer: { ...emptyLookup, phone: null, email: null, street: null, city: null, state: null, zipCode: null, applicationStatus: null, portalAccess: null },
    puppy: { ...emptyLookup, breed: null, sex: null, color: null, dob: null, status: null, imageUrl: null },
    adoption: { stage: null, status: null, pipeline: null, type: null, portalAccess: null, closingDate: null, pickDate: null, nextStep: null, description: null },
    payment: { amountPrice: null, amount: null, adminFee: null, depositPaid: null, balanceRemaining: null, paymentStatus: null, expectedRevenue: null, financingRecordName: null },
    pickupDelivery: { type: null, status: null, scheduledDateTime: null, notes: null, deliveryAddressConfirmed: null, balanceClearedForPickup: null, confirmationSent: null, reminderSent: null, requestedChange: null },
    communications: { autoRespondersEnabled: null, conversationTeamAssigned: null, smsOptOut: null, lastRepliedAt: null, lastSentAt: null, inboundCount: null, outboundCount: null },
    documents: [],
    credit: { creditId: null, businessCreditId: null, businessName: null, employerIdentification: null, ssnLast4: null, socialLeadId: null },
    system: { createdBy: null, modifiedBy: null, connectedToName: null, connectedToId: null, zohoRecordId: id, lastSyncAt: null, syncStatus: null },
  };
}

function normalizeLookup(value) {
  if (!value) return emptyLookup;
  if (typeof value === "string") return { id: null, name: value };
  return { id: clean(value.id), name: clean(value.name || value.Name || value.Full_Name) };
}

function clean(value) {
  if (value === undefined || value === null || value === "") return null;
  return String(value);
}

function toNumber(value) {
  if (value === undefined || value === null || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function toBoolean(value) {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value === "boolean") return value;
  return ["true", "yes", "enabled", "1"].includes(String(value).toLowerCase());
}

function maskToLast4(value) {
  if (!value) return null;
  const digits = String(value).replace(/\D/g, "");
  return digits.length >= 4 ? digits.slice(-4) : null;
}

