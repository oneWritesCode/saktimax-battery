import { Metadata } from "next";
import ProductsClient from "./ProductsClient";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Products | Saktimax Energy - Lithium Battery Range",
  description:
    "Explore our range of LiFePO4 batteries for EV Scooty, E-Rickshaw, Inverters, and Solar applications. High performance and long life.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-32 pb-24 text-center">Loading products...</div>
      }
    >
      <ProductsClient />
    </Suspense>
  );
}
