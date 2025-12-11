/**
 * Home Page
 *
 * S3K Tech template landing page with quick start instructions.
 */

import { Metadata } from "next";
import Image from "next/image";
import { FileCode, Book, Rocket, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "S3K Next.js Template",
  description: "Internal Next.js 16 template for S3K Tech applications",
};

export default function HomePage() {
  return (
    <div className="s3k-bg-gradient">
      <div className="s3k-container py-16">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center mb-16">
          <Image
            src="/S3Ktech-Logo.png"
            alt="S3K Tech"
            width={180}
            height={60}
            className="mb-6"
            priority
          />
          <h1 className="text-3xl font-semibold text-[var(--s3k-slate-dark)] mb-3">
            Next.js 16 Template
          </h1>
          <p className="text-[var(--s3k-slate-medium)] mb-4">
            Internal application starter for S3K Tech
          </p>
          <span className="s3k-code text-xs">v0.1.0</span>
        </section>

        {/* Quick Start Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="s3k-card group hover:border-[var(--s3k-primary)]">
            <FileCode className="h-8 w-8 text-[var(--s3k-primary)] mb-4" />
            <h2 className="font-medium text-[var(--s3k-slate-dark)] mb-2">
              Edit
            </h2>
            <p className="text-sm text-[var(--s3k-slate-medium)]">
              Start by editing{" "}
              <code className="s3k-code">src/app/(public)/page.tsx</code>
            </p>
          </div>

          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="s3k-card group hover:border-[var(--s3k-primary)] flex flex-col"
          >
            <Book className="h-8 w-8 text-[var(--s3k-primary)] mb-4" />
            <h2 className="font-medium text-[var(--s3k-slate-dark)] mb-2 flex items-center gap-2">
              Docs
              <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
            </h2>
            <p className="text-sm text-[var(--s3k-slate-medium)]">
              Read the Next.js documentation
            </p>
          </a>

          <div className="s3k-card group hover:border-[var(--s3k-primary)]">
            <Rocket className="h-8 w-8 text-[var(--s3k-primary)] mb-4" />
            <h2 className="font-medium text-[var(--s3k-slate-dark)] mb-2">
              Build
            </h2>
            <p className="text-sm text-[var(--s3k-slate-medium)]">
              Create your next S3K application
            </p>
          </div>
        </section>

        {/* Key Files Section */}
        <section className="rounded-[4px] bg-[var(--s3k-slate-dark)] p-6 text-white">
          <h3 className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-wide">
            Key Files
          </h3>
          <div className="space-y-2 font-mono text-sm">
            <div className="flex items-center gap-3">
              <span className="text-gray-500">01</span>
              <span>src/app/(public)/page.tsx</span>
              <span className="text-gray-500 ml-auto">Homepage</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500">02</span>
              <span>src/proxy.ts</span>
              <span className="text-gray-500 ml-auto">Auth middleware</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500">03</span>
              <span>src/lib/actions/</span>
              <span className="text-gray-500 ml-auto">Server actions</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500">04</span>
              <span>src/lib/data/</span>
              <span className="text-gray-500 ml-auto">Data fetching</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
