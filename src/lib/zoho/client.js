const DEFAULT_API_DOMAIN = "https://www.zohoapis.com";

export const ZOHO_MODULES = {
  ADOPTIONS: "Deals",
  BUYERS: "Contacts",
  LEADS: "Leads",
  APPLICATIONS: "Applications",
  PUPPY_APPLICATIONS: "Puppy_Applications",
  PUPPY_APPLICATIONS_SWVA: "Puppy_Applications_SWVA",
  TASKS: "Tasks",
  CALLS: "Calls",
  PUPPIES: "Puppies",
  PAYMENTS: "Payments",
  FINANCE_PAYMENTS: "Finance_Payments",
  DOCUMENTS: "Documents",
  SMOOTH_MESSAGES: "twiliosmsextension0__Sent_SMS",
  ZOHO_SIGN_DOCUMENTS: "zohosign__ZohoSign_Documents",
  ZOHO_SIGN_RECIPIENTS: "zohosign__ZohoSign_Recipients",
  ZOHO_SIGN_DOCUMENT_EVENTS: "zohosign__ZohoSign_Document_Events",
};

export function getZohoRuntimeConfig() {
  return {
    proxyUrl: import.meta.env.VITE_ZOHO_PROXY_URL || "/api/zoho",
    apiDomain: import.meta.env.VITE_ZOHO_API_DOMAIN || DEFAULT_API_DOMAIN,
  };
}

export function hasZohoProxyConfig() {
  const config = getZohoRuntimeConfig();
  return Boolean(config.proxyUrl);
}

export async function fetchZohoRecord(moduleApiName, recordId) {
  const config = getZohoRuntimeConfig();

  if (!config.proxyUrl) {
    throw new Error(
      "Zoho proxy is not configured. Add VITE_ZOHO_PROXY_URL for browser-safe CRM requests."
    );
  }

  const endpoint = createProxyUrl(config.proxyUrl, `crm/v8/${moduleApiName}/${recordId}`);
  const response = await fetch(endpoint.toString(), {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Zoho ${moduleApiName} fetch failed with status ${response.status}`);
  }

  const payload = await response.json();
  return Array.isArray(payload.data) ? payload.data[0] || null : payload.data || null;
}

export async function fetchZohoRecords(moduleApiName, params = {}) {
  const config = getZohoRuntimeConfig();

  if (!config.proxyUrl) {
    throw new Error(
      "Zoho proxy is not configured. Add VITE_ZOHO_PROXY_URL for browser-safe CRM requests."
    );
  }

  const endpoint = createProxyUrl(config.proxyUrl, `crm/v8/${moduleApiName}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      endpoint.searchParams.set(key, value);
    }
  });

  const response = await fetch(endpoint.toString(), {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Zoho ${moduleApiName} fetch failed with status ${response.status}`);
  }

  const payload = await response.json();
  return Array.isArray(payload.data) ? payload.data : [];
}

function createProxyUrl(proxyUrl, path) {
  const base = proxyUrl.replace(/\/$/, "");
  const target = `${base}/${path.replace(/^\//, "")}`;

  if (/^https?:\/\//i.test(target)) {
    return new URL(target);
  }

  const origin = globalThis.location?.origin || "http://localhost";
  return new URL(target, origin);
}
