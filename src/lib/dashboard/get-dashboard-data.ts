import { fetchZohoRecords, hasZohoProxyConfig, type ZohoRecord } from "../zoho/client";
import { ZOHO_MODULES, type ZohoModuleApiName } from "../zoho/modules";
import { buildDashboardData, emptyDashboardData } from "./metrics";
import type { DashboardData } from "./types";

const MODULE_REQUESTS = {
  deals: ZOHO_MODULES.ADOPTIONS,
  contacts: ZOHO_MODULES.BUYERS,
  leads: ZOHO_MODULES.LEADS,
  applications: ZOHO_MODULES.APPLICATIONS,
  puppyApplications: ZOHO_MODULES.PUPPY_APPLICATIONS,
  puppyApplicationsSwva: ZOHO_MODULES.PUPPY_APPLICATIONS_SWVA,
  puppies: ZOHO_MODULES.PUPPIES,
  payments: ZOHO_MODULES.PAYMENTS,
  financePayments: ZOHO_MODULES.FINANCE_PAYMENTS,
  tasks: ZOHO_MODULES.TASKS,
  calls: ZOHO_MODULES.CALLS,
  documents: ZOHO_MODULES.DOCUMENTS,
  zohoSignDocuments: ZOHO_MODULES.ZOHO_SIGN_DOCUMENTS,
  zohoSignRecipients: ZOHO_MODULES.ZOHO_SIGN_RECIPIENTS,
  zohoSignEvents: ZOHO_MODULES.ZOHO_SIGN_DOCUMENT_EVENTS,
  smoothMessages: ZOHO_MODULES.SMOOTH_MESSAGES,
} satisfies Record<string, ZohoModuleApiName>;

type ModuleKey = keyof typeof MODULE_REQUESTS;

export async function getDashboardData(dateRange: DashboardData["dateRange"]): Promise<DashboardData> {
  if (!hasZohoProxyConfig()) {
    return {
      ...emptyDashboardData,
      dateRange,
    };
  }

  const entries = await Promise.all(
    Object.entries(MODULE_REQUESTS).map(async ([key, moduleApiName]) => {
      const result = await fetchSafe(moduleApiName);
      return [key as ModuleKey, result] as const;
    }),
  );

  const records = Object.fromEntries(entries.map(([key, result]) => [key, result.records])) as Record<
    ModuleKey,
    ZohoRecord[]
  >;
  const failedModules = entries.filter(([, result]) => result.failed).map(([, result]) => result.moduleApiName);

  return buildDashboardData(
    {
      deals: records.deals,
      applications: records.applications,
      puppyApplications: records.puppyApplications,
      puppyApplicationsSwva: records.puppyApplicationsSwva,
      puppies: records.puppies,
      payments: records.payments,
      financePayments: records.financePayments,
      tasks: records.tasks,
      calls: records.calls,
      documents: records.documents,
      zohoSignDocuments: records.zohoSignDocuments,
      zohoSignRecipients: records.zohoSignRecipients,
      zohoSignEvents: records.zohoSignEvents,
      smoothMessages: records.smoothMessages,
    },
    dateRange,
    failedModules,
  );
}

async function fetchSafe(moduleApiName: ZohoModuleApiName) {
  try {
    return {
      moduleApiName,
      records: await fetchZohoRecords(moduleApiName, { perPage: 200 }),
      failed: false,
    };
  } catch {
    return { moduleApiName, records: [], failed: true };
  }
}
