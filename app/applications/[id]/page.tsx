import { Suspense } from "react";
import { applications } from "@/app/lib/applications";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

async function ApplicationContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const app = applications.find(
    (item) => item.id === id && item.status === "active"
  );

  if (!app) notFound();

  return (
    <>
      {/* Application Header */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 px-5">

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm"
          >
            <ArrowLeft size={17} />
            Back
          </Link>

          <div className="h-5 border-l border-gray-200" />

          <h1 className="text-sm font-light">
            {app.name}
          </h1>
        </div>

        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium hover:bg-gray-900"
        >
          Open externally
          <ExternalLink size={13} />
        </a>

      </header>

      {/* Embedded Application */}
      <div className="flex-1 overflow-hidden">
        <iframe
          src={app.url}
          title={app.name}
          className="h-full min-h-[calc(100vh-56px)] w-full border-0"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="clipboard-read; clipboard-write; fullscreen"
        />
      </div>
    </>
  );
}

export default function ApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="flex min-h-screen flex-col bg-gary-600">
      <Suspense
        fallback={
          <div className="flex h-14 shrink-0 items-center border-b border-gray-200 px-5 text-sm">
            Loading application...
          </div>
        }
      >
        <ApplicationContent params={params} />
      </Suspense>
    </main>
  );
}