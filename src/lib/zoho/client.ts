import type { ZohoModuleApiName } from "./modules";

type FetchOptions = {
  perPage?: number;
  page?: number;
};

export type ZohoRecord = Record<string, unknown>;

export function hasZohoProxyConfig() {
  return Boolean(import.meta.env.VITE_ZOHO_PROXY_URL);
}

export async function fetchZohoRecords(
  moduleApiName: ZohoModuleApiName,
  options: FetchOptions = {},
): Promise<ZohoRecord[]> {
  const proxyUrl = import.meta.env.VITE_ZOHO_PROXY_URL;

  if (!proxyUrl) {
    throw new Error("Zoho CRM is not connected.");
  }

  const endpoint = new URL(
    `${proxyUrl.replace(/\/$/, "")}/crm/v8/${moduleApiName}`,
    window.location.origin,
  );
  endpoint.searchParams.set("per_page", String(options.perPage ?? 200));
  endpoint.searchParams.set("page", String(options.page ?? 1));

  const response = await fetch(endpoint.toString(), {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Zoho ${moduleApiName} fetch failed with status ${response.status}.`);
  }

  const payload = (await response.json()) as { data?: unknown };
  return Array.isArray(payload.data) ? (payload.data as ZohoRecord[]) : [];
}
