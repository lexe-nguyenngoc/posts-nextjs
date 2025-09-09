import { beforeEach, describe, expect, it, MockedFunction, vi } from "vitest";

vi.mock("next/headers", () => ({ cookies: vi.fn() }));
vi.mock("./jwt", () => ({ verifyAccessToken: vi.fn() }));
vi.mock("@/database/db", () => ({ default: { user: { findFirst: vi.fn() } } }));

import { cookies } from "next/headers";

import { auth } from "./auth";
import { verifyAccessToken } from "./jwt";
import db from "@/database/db";

type MockCookie = { value: string };
interface MockCookies {
  get: (name: string) => MockCookie | null;
}

const mockedCookies = cookies as unknown as MockedFunction<
  () => Promise<MockCookies>
>;
const mockedVerify = verifyAccessToken as unknown as MockedFunction<
  (t: string) => { isValid: boolean; data?: { id: string } }
>;
const mockedFindFirst = db.user.findFirst as unknown as MockedFunction<
  (args: { where: { id: string } }) => Promise<{ id: string } | null>
>;

describe("auth()", () => {
  beforeEach(() => vi.clearAllMocks());

  it("should return isAuth = false when no access token cookie is found", async () => {
    mockedCookies.mockResolvedValue({ get: () => null });

    const result = await auth();

    expect(result).toEqual({ isAuth: false, userInfo: null });
  });

  it("should return isAuth = false when access token cookie is found but it's invalid", async () => {
    mockedCookies.mockResolvedValue({ get: () => ({ value: "bad.token" }) });
    mockedVerify.mockReturnValue({ isValid: false });

    const result = await auth();

    expect(result).toEqual({ isAuth: false, userInfo: null });
  });

  it("should return isAuth = false when access token found but user does not found", async () => {
    mockedCookies.mockResolvedValue({ get: () => ({ value: "ok.token" }) });
    mockedVerify.mockReturnValue({ isValid: true, data: { id: "u1" } });
    mockedFindFirst.mockResolvedValue(null);

    const res = await auth();

    expect(res).toEqual({ isAuth: false, userInfo: null });
  });

  it("should return isAuth = true when access token found and user found", async () => {
    mockedCookies.mockResolvedValue({ get: () => ({ value: "ok.token" }) });
    mockedVerify.mockReturnValue({ isValid: true, data: { id: "u1" } });
    mockedFindFirst.mockResolvedValue({ id: "u1" });

    const res = await auth();
    expect(res).toEqual({ isAuth: true, userInfo: { id: "u1" } });
  });
});
