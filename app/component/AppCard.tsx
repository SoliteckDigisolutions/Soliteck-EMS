
"use client";

import {
  Wallet,
  Component,
  Users,
  ArrowUpRight,
  ExternalLink,
  Layers,
} from "lucide-react";

import type { Application } from "@/app/lib/applications";
import Link from "next/link";

interface AppCardProps {
  app: Application;
}

const iconMap = {
  wallet: Wallet,
  component: Component,
  users: Users,
  layers: Layers,
};

export default function AppCard({ app }: AppCardProps) {
  const Icon =
    iconMap[app.icon as keyof typeof iconMap] || Layers;

  return (
    <Link
     href={`/applications/${app.id}`}
      rel="noopener noreferrer"
      className="group relative flex min-h-[205px] flex-col rounded-xl border border-[#e5e5e5] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-gray-400 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#eeeeee] bg-[#fafafa] text-gray-700 transition-colors group-hover:bg-black group-hover:text-white">
          <Icon size={21} strokeWidth={1.7} />
        </div>

        <span className="flex items-center gap-1.5 rounded-full border border-green-100 bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-700">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          Active
        </span>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[15px] font-semibold tracking-tight text-[#171717]">
            {app.name}
          </h3>

          <ArrowUpRight
            size={17}
            className="text-gray-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black"
          />
        </div>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
          {app.description || "Access your application workspace."}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-[#f0f0f0] pt-4">
        <span className="text-xs text-gray-400">
          {app.category || "Application"}
        </span>

        <span className="flex items-center gap-1 text-xs font-medium text-gray-600 transition-colors group-hover:text-black">
          Open application
          <ExternalLink size={12} />
        </span>
      </div>
    </Link>
  );
}
