import { describe, expect, it } from "vitest";
import { formatSeats } from "@/lib/utils";

describe("formatSeats", () => {
  it.each([0, null, undefined])("labels an unlisted vacancy count for %s", (seats) => {
    expect(formatSeats(seats)).toBe("Vacancies not mentioned");
  });

  it("keeps known vacancy counts readable", () => {
    expect(formatSeats(1)).toBe("1 seat");
    expect(formatSeats(12)).toBe("12 seats");
  });
});