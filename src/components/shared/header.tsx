/**
 * Shared Header Component
 *
 * S3K Tech branded header with logo and navigation.
 */

import { SignedIn, SignedOut, SignOutButton } from "@clerk/nextjs";
import { LogIn, LogOut } from "lucide-react";
import Link from "next/link";

import { Logo } from "./logo";

export function Header() {
  return (
    <header className="border-b border-border bg-background">
      <div className="s3k-container flex h-16 items-center justify-between">
        <Logo width={100} height={32} />
        <nav className="flex items-center gap-6">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Docs
          </a>
          <a
            href="https://github.com/s3k-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </a>

          <SignedOut>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-[4px] bg-(--s3k-primary) px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-(--s3k-primary-dark)"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>
          </SignedOut>

          <SignedIn>
            <SignOutButton>
              <button className="inline-flex items-center gap-2 rounded-[4px] border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </SignOutButton>
          </SignedIn>
        </nav>
      </div>
    </header>
  );
}
