"use client";

/**
 * Submit Button Component
 *
 * Form submit button with loading state support.
 */

import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  children: React.ReactNode;
  pending?: boolean;
  pendingText?: string;
  className?: string;
}

export function SubmitButton({
  children,
  pending,
  pendingText = "Submitting...",
  className,
}: SubmitButtonProps) {
  return (
    <Button type="submit" disabled={pending} className={className}>
      {pending ? pendingText : children}
    </Button>
  );
}
