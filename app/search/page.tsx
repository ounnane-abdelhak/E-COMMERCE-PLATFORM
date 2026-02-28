import { Suspense } from "react";
import SearchPageClient from "./SearchPageClient";

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex w-full max-w-6xl px-4 sm:px-6 py-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
            Loading search results...
          </div>
        </main>
      }
    >
      <SearchPageClient />
    </Suspense>
  );
}
