import { describe, it, expect } from "vitest";
import { evaluatePcBuild } from "../pc-builder";
import { SEED_PRODUCTS, SEED_CATEGORIES, SEED_BRANDS } from "@/scripts/seed/data/catalog";

describe("PC Builder compatibility checks", () => {
  it("detects socket mismatch between AM4 CPU and LGA1700 Motherboard", () => {
    const res = evaluatePcBuild({
      cpu: {
        id: "1",
        name: "Ryzen 5 5600",
        price: 13200,
        specs: { Socket: "AM4", "DDR Type": "DDR4", TDP: "65W" },
      },
      motherboard: {
        id: "2",
        name: "B760M",
        price: 16400,
        specs: { Socket: "LGA1700", "DDR Type": "DDR4", "Form Factor": "Micro-ATX" },
      },
    });
    expect(res.isCompatible).toBe(false);
    expect(res.issues.some((i) => i.message.includes("socket"))).toBe(true);
  });

  it("detects DDR type mismatch between AM5 Motherboard and DDR4 RAM", () => {
    const res = evaluatePcBuild({
      motherboard: {
        id: "2",
        name: "B650M",
        price: 21200,
        specs: { Socket: "AM5", "DDR Type": "DDR5", "Form Factor": "Micro-ATX" },
      },
      ram: { id: "3", name: "DDR4 16GB", price: 4400, specs: { "DDR Type": "DDR4", TDP: "5W" } },
    });
    expect(res.isCompatible).toBe(false);
    expect(res.issues.some((i) => i.message.includes("DDR5"))).toBe(true);
  });

  it("passes compatible AM5 build with sufficient PSU wattage", () => {
    const res = evaluatePcBuild({
      cpu: {
        id: "1",
        name: "Ryzen 5 7600",
        price: 21900,
        specs: { Socket: "AM5", "DDR Type": "DDR5", TDP: "65W" },
      },
      motherboard: {
        id: "2",
        name: "B650M",
        price: 21200,
        specs: { Socket: "AM5", "DDR Type": "DDR5", "Form Factor": "Micro-ATX" },
      },
      ram: { id: "3", name: "DDR5 16GB", price: 6200, specs: { "DDR Type": "DDR5", TDP: "6W" } },
      gpu: { id: "4", name: "RTX 4060", price: 39900, specs: { TDP: "115W" } },
      psu: { id: "5", name: "650W PSU", price: 6300, specs: { Wattage: "650W" } },
    });
    expect(res.isCompatible).toBe(true);
    expect(res.estimatedWattage).toBe(45 + 65 + 6 + 115);
    expect(res.totalPrice).toBe(95500);
  });
});

describe("Seed catalog integrity", () => {
  it("contains 15 categories, 10 fictional brands, and >= 60 products", () => {
    expect(SEED_CATEGORIES.length).toBe(15);
    expect(SEED_BRANDS.length).toBe(10);
    expect(SEED_PRODUCTS.length).toBeGreaterThanOrEqual(60);
  });
});
