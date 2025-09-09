import formatDate from "./date";

describe("formatDate()", () => {
  it("should return correct format", () => {
    const date = new Date("10/1/2000");

    const result = formatDate(date);

    expect(result).toEqual("October 1, 2000");
  });
});
