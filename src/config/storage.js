const TOKEN = "token";
const REFRESH_TOKEN = "refreshToken";
const USER_ID = "userId";
const USER_NICK = "userNick";
const PROFILE = "profile";

function decodeBase64Url(str) {
  const normalized = str.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    "="
  );
  if (typeof atob === "function") {
    return atob(padded);
  }
  return Buffer.from(padded, "base64").toString("utf8");
}

export function isTokenValid(token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  try {
    const payload = JSON.parse(decodeBase64Url(parts[1]));
    if (typeof payload.exp === "number") {
      return payload.exp * 1000 > Date.now();
    }
    return true;
  } catch {
    return false;
  }
}

export function hasValidSession() {
  const token = getToken();
  if (isTokenValid(token)) return true;
  const refresh = getRefreshToken();
  return isTokenValid(refresh);
}

export function setStorage(data) {
  if (typeof window === "undefined" || !data) return;

  try {
    if (data.token) localStorage.setItem(TOKEN, data.token);
    if (data.refreshToken) localStorage.setItem(REFRESH_TOKEN, data.refreshToken);
    const id = data.id ?? data.user_id;
    const username = data.username ?? data.user_nickname;
    if (id) localStorage.setItem(USER_ID, id);
    if (username) localStorage.setItem(USER_NICK, username);
    const currentProfile = getUserData() || {};
    localStorage.setItem(
      PROFILE,
      JSON.stringify({ ...currentProfile, ...data })
    );
    window.dispatchEvent(new Event("authchange"));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
}

export function setAuthTokens(tokens) {
  if (typeof window === "undefined" || !tokens) return;

  try {
    if (tokens.token) localStorage.setItem(TOKEN, tokens.token);
    if (tokens.refreshToken) {
      localStorage.setItem(REFRESH_TOKEN, tokens.refreshToken);
    }
    window.dispatchEvent(new Event("authchange"));
  } catch (error) {
    console.error("Error saving authentication tokens:", error);
  }
}

export function getToken() {
  if (typeof window === "undefined") return null;

  try {
    return localStorage.getItem(TOKEN);
  } catch (error) {
    console.error("Error reading token:", error);
    return null;
  }
}

export function getRefreshToken() {
  if (typeof window === "undefined") return null;

  try {
    return localStorage.getItem(REFRESH_TOKEN);
  } catch (error) {
    console.error("Error reading refresh token:", error);
    return null;
  }
}

export function getUserData() {
  if (typeof window === "undefined") return null;

  try {
    const data = localStorage.getItem(PROFILE);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error parsing user data:", error);
    return null;
  }
}

export function getUserId() {
  if (typeof window === "undefined") return null;
  const data = getUserData();
  return data?.id ?? data?.user_id ?? localStorage.getItem(USER_ID) ?? null;
}

export function getUserNick() {
  if (typeof window === "undefined") return null;
  const data = getUserData();
  return data?.username ?? data?.user_nickname ?? localStorage.getItem(USER_NICK) ?? null;
}

export function clearStorage() {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(TOKEN);
    localStorage.removeItem(REFRESH_TOKEN);
    localStorage.removeItem(USER_ID);
    localStorage.removeItem(USER_NICK);
    localStorage.removeItem(PROFILE);
    window.dispatchEvent(new Event("authchange"));
  } catch (error) {
    console.error("Error clearing storage:", error);
  }
}
