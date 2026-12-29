
"use client";

import { useMemo, useState } from "react";
import { applications } from "@/app/lib/applications";
import AppCard from "../component/AppCard";
import {
  Search,
  LayoutGrid,
} from "lucide-react";
import Image from "next/image";

export default function page() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const activeApps = applications.filter(
    (app) => app.status === "active"
  );

  const categories = [
    "All",
    ...new Set(
      activeApps.map((app) => app.category).filter(Boolean) as string[]
    ),
  ];

  const filteredApps = useMemo(() => {
    return activeApps.filter((app) => {
      const matchesSearch =
        app.name.toLowerCase().includes(search.toLowerCase()) ||
        app.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || app.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [activeApps, search, category]);

  return (
    <main className="min-h-screen bg-[#fafafa] text-[#171717]">

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-gray-300 backdrop-blur-xl">
        <div className="mx-auto flex h-16  items-center justify-between px-6 lg:px-10">

          <div className="flex items-center gap-3">
          <div className="relative h-22 w-40">
  <Image
    src="/soliteck.svg"
    fill
    alt="Soliteck Logo"
    className="object-contain"

  />
</div>

            

          </div>

          <div className="flex items-center gap-3">
            {/* <span className="hidden text-xs text-gray-400 sm:block">
              Application Portal
            </span>

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-semibold text-white">
              S
            </div> */}
          </div>
        </div>
      </header>

      <div className="mx-auto p-8">

        {/* Hero */}
        <section className="mb-12">
        

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl lg:text-5xl">
                Welcome to Soliteck-EMS.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                Employee Management Syaytems of all departments 
              </p>
            </div>

            
          </div>
        </section>

        {/* Application Section */}
        <section>

          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                Applications
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Select an application to get started.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-md border border-[#eaeaea] bg-white px-2.5 py-1.5 text-xs text-gray-500">
                {filteredApps.length} results
              </span>

              <button className="rounded-md border border-[#eaeaea] bg-white p-2 text-gray-500 hover:bg-gray-50">
                <LayoutGrid size={16} />
              </button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">

            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search applications..."
                className="h-10 w-fit rounded-lg border border-[#e5e5e5] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`whitespace-nowrap rounded-lg border px-4 py-2 text-sm transition ${
                    category === item
                      ? "border-black bg-black text-white"
                      : "border-[#e5e5e5] bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Application Cards */}
          {filteredApps.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredApps.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center">
              <Search className="mx-auto mb-3 text-gray-400" size={25} />

              <h3 className="font-medium">
                No applications found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try searching with another name or category.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
