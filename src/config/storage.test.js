import {
  clearStorage,
  getUserNick,
  hasValidSession,
  isTokenValid,
  setStorage,
} from "./storage";

function makeJwt(payload) {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" }))
    .toString("base64")
    .replace(/=+$/, "");
  const body = Buffer.from(JSON.stringify(payload))
    .toString("base64")
    .replace(/=+$/, "");
  return `${header}.${body}.sig`;
}

describe("storage JWT & session validation", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("accepts valid non-expired JWT and rejects expired or malformed tokens", () => {
    const valid = makeJwt({ exp: Math.floor(Date.now() / 1000) + 3600 });
    const expired = makeJwt({ exp: Math.floor(Date.now() / 1000) - 60 });

    expect(isTokenValid(valid)).toBe(true);
    expect(isTokenValid(expired)).toBe(false);
    expect(isTokenValid("not-a-jwt")).toBe(false);
    expect(isTokenValid(null)).toBe(false);
  });

  test("hasValidSession stays true if refresh token is still valid when access token expired", () => {
    const expiredAccess = makeJwt({ exp: Math.floor(Date.now() / 1000) - 10 });
    const validRefresh = makeJwt({ exp: Math.floor(Date.now() / 1000) + 3600 });

    setStorage({
      token: expiredAccess,
      refreshToken: validRefresh,
      id: "u1",
      username: "alice",
    });

    expect(hasValidSession()).toBe(true);
    setStorage({ username: "bob" });
    expect(getUserNick()).toBe("bob");
    clearStorage();
    expect(hasValidSession()).toBe(false);
  });
});
