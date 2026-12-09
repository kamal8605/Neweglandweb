import { describe, expect, it } from "vitest";
import { brandFilterParams } from "./brandFilter";

describe("brandFilterParams", () => {
  it("asks for every brand when nothing narrows the list", () => {
    expect(brandFilterParams({})).toBeUndefined();
  });

  it("narrows the brands to a category and sub-category", () => {
    expect(brandFilterParams({ category_id: 4 })).toEqual({ category_id: 4 });
    expect(brandFilterParams({ category_id: 4, sub_category_id: 9 })).toEqual({ category_id: 4, sub_category_id: 9 });
  });
});
