/**
 * Logo Component
 *
 * S3K Tech brand logo component used across the application.
 */

import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  href?: string;
  className?: string;
  width?: number;
  height?: number;
}

export function Logo({
  href = "/",
  className,
  width = 120,
  height = 40,
}: LogoProps) {
  const logoImage = (
    <Image
      src="/S3Ktech-Logo.png"
      alt="S3K Tech"
      width={width}
      height={height}
      className="h-auto w-auto"
      priority
    />
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {logoImage}
      </Link>
    );
  }

  return <div className={className}>{logoImage}</div>;
}
