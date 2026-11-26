import type { Metadata } from "next";
import { getAllCatalogProducts } from "@/server/queries/catalog";
import { PcBuilderClient } from "@/components/pc-builder/PcBuilderClient";

export const metadata: Metadata = {
  title: "PC Builder — Custom PC Compatibility & Wattage Checker",
  description:
    "Build your custom desktop PC in Bangladesh with live CPU socket, DDR4/DDR5 RAM, and PSU wattage compatibility checks at ODL Tech.",
};

export default async function PcBuilderPage() {
  const products = await getAllCatalogProducts();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PcBuilderClient products={products} />
    </div>
  );
}
