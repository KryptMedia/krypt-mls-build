/**
 * User Avatar Component
 *
 * Displays user avatar with fallback.
 */

import Image from "next/image";

interface UserAvatarProps {
  src?: string | null;
  alt: string;
  size?: number;
  className?: string;
}

export function UserAvatar({
  src,
  alt,
  size = 40,
  className,
}: UserAvatarProps) {
  if (!src) {
    return (
      <div className={className}>{/* TODO: Implement fallback avatar */}</div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={className}
    />
  );
}
