import { Suspense } from "react";
import { ShopContent } from "./shop-content";

function ShopFallback() {
  return (
    <div className="min-h-[30vh] bg-neutral-mesh px-4 py-16 text-center text-neutral-500">
      Loading shop...
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopContent />
    </Suspense>
  );
}
