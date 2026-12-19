import { describe, it, expect } from "vitest";
import { filterBySpice } from "../features.js";

const sampleMenu = [
  { id: "1", name: "Nasi Lemak", spiceLevel: 1 },
  { id: "2", name: "Ayam Penyet", spiceLevel: 3 },
  { id: "3", name: "Roti Canai", spiceLevel: 0 },
  { id: "4", name: "Teh Tarik" }, // no spiceLevel field
];

describe("filterBySpice", () => {
  it("returns only non-spicy items when maxSpice is 0", () => {
    const result = filterBySpice(sampleMenu, 0);
    expect(result.map((i) => i.id)).toEqual(["3", "4"]);
  });

  it("returns all items when maxSpice is 3", () => {
    const result = filterBySpice(sampleMenu, 3);
    expect(result).toHaveLength(4);
  });

  it("treats items with no spiceLevel as 0", () => {
    const result = filterBySpice([{ id: "x", name: "Air Kosong" }], 0);
    expect(result).toHaveLength(1);
  });
});
