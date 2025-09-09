import { describe, it, expect } from "vitest";

import { formUrlQuery } from "./url";

describe("formUrlQuery()", () => {
  it("should return compose params", () => {
    expect(
      formUrlQuery({
        paramsStr: "page=1&limit=10",
        addObj: { search: "nextjs" }
      })
    ).toBe("/?limit=10&page=1&search=nextjs");
  });

  it("should return removed params url", () => {
    expect(
      formUrlQuery({
        paramsStr: "page=1&limit=10",
        removeKeys: ["page"]
      })
    ).toBe("/?limit=10");
  });
});
