"use client";

import { Suspense } from "react";
import { BrowseLayout } from "@/components/browse/BrowseLayout";

function NewArrivalsInner() {
  // No category pills here (client report #5): every top-level category used to be passed as a "sub-category",
  // which drew a wall of pills above the list. The sidebar already filters by category.
  return (
    <BrowseLayout
      crumbs={[{ label: "New Arrivals" }]}
      title="New arrivals · this month"
      defaultSort="newest"
    />
  );
}

export default function NewArrivalsPage() {
  return (
    <Suspense>
      <NewArrivalsInner />
    </Suspense>
  );
}
