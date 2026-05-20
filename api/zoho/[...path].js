const DEFAULT_ACCOUNTS_DOMAIN = "https://accounts.zoho.com";
const DEFAULT_API_DOMAIN = "https://www.zohoapis.com";

const REQUIRED_ENV = [
  "ZOHO_CLIENT_ID",
  "ZOHO_CLIENT_SECRET",
  "ZOHO_REFRESH_TOKEN",
];

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const missing = REQUIRED_ENV.filter((name) => !process.env[name]);
  if (missing.length) {
    return response.status(503).json({
      error: "Zoho CRM is not configured.",
      missing,
    });
  }

  try {
    const path = normalizePath(request.query.path);
    if (!path.startsWith("crm/v8/")) {
      return response.status(400).json({ error: "Unsupported Zoho endpoint." });
    }

    const accessToken = await getZohoAccessToken();
    const apiDomain = stripTrailingSlash(process.env.ZOHO_API_DOMAIN || DEFAULT_API_DOMAIN);
    const zohoUrl = new URL(`${apiDomain}/${path}`);

    Object.entries(request.query).forEach(([key, value]) => {
      if (key === "path") return;
      if (Array.isArray(value)) {
        value.forEach((entry) => zohoUrl.searchParams.append(key, entry));
      } else if (value !== undefined) {
        zohoUrl.searchParams.set(key, value);
      }
    });

    const zohoResponse = await fetch(zohoUrl.toString(), {
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
        Accept: "application/json",
      },
    });

    const text = await zohoResponse.text();
    response.status(zohoResponse.status);
    response.setHeader("Content-Type", zohoResponse.headers.get("content-type") || "application/json");
    return response.send(text);
  } catch (error) {
    return response.status(500).json({
      error: "Zoho request failed.",
      message: error.message,
    });
  }
}

async function getZohoAccessToken() {
  const accountsDomain = stripTrailingSlash(process.env.ZOHO_ACCOUNTS_DOMAIN || DEFAULT_ACCOUNTS_DOMAIN);
  const tokenUrl = new URL(`${accountsDomain}/oauth/v2/token`);
  tokenUrl.searchParams.set("refresh_token", process.env.ZOHO_REFRESH_TOKEN);
  tokenUrl.searchParams.set("client_id", process.env.ZOHO_CLIENT_ID);
  tokenUrl.searchParams.set("client_secret", process.env.ZOHO_CLIENT_SECRET);
  tokenUrl.searchParams.set("grant_type", "refresh_token");

  const tokenResponse = await fetch(tokenUrl.toString(), { method: "POST" });
  const payload = await tokenResponse.json();

  if (!tokenResponse.ok || !payload.access_token) {
    throw new Error("Unable to refresh Zoho access token.");
  }

  return payload.access_token;
}

function normalizePath(path) {
  if (Array.isArray(path)) {
    return path.join("/");
  }
  return String(path || "");
}

function stripTrailingSlash(value) {
  return value.replace(/\/$/, "");
}
