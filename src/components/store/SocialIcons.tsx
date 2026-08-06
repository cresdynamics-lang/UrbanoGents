"use client";

import type { CSSProperties, ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faFacebookF,
  faXTwitter,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

type IconProps = {
  className?: string;
  /** When true, wrap in the brand’s coloured badge (recommended) */
  branded?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeMap = {
  sm: "h-8 w-8 text-sm",
  md: "h-10 w-10 text-base",
  lg: "h-[54px] w-[54px] text-2xl",
};

function BrandBadge({
  href,
  label,
  className,
  size = "md",
  style,
  children,
}: {
  href?: string;
  label: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  style?: CSSProperties;
  children: ReactNode;
}) {
  const classes = `inline-flex items-center justify-center rounded-full text-white shadow-sm transition-transform hover:scale-105 ${sizeMap[size]} ${className || ""}`;
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        className={classes}
        style={style}
      >
        {children}
      </a>
    );
  }
  return (
    <span className={classes} style={style} aria-hidden>
      {children}
    </span>
  );
}

/** Instagram — official gradient + white glyph */
export function InstagramIcon({ className, branded = true, size = "md" }: IconProps) {
  const icon = (
    <FontAwesomeIcon icon={faInstagram} className={branded ? undefined : className} />
  );
  if (!branded) {
    return (
      <FontAwesomeIcon
        icon={faInstagram}
        className={className}
        style={{ color: "#E4405F" }}
      />
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full text-white ${sizeMap[size]} ${className || ""}`}
      style={{
        background:
          "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
      }}
    >
      {icon}
    </span>
  );
}

/** Facebook — #1877F2 */
export function FacebookIcon({ className, branded = true, size = "md" }: IconProps) {
  if (!branded) {
    return (
      <FontAwesomeIcon
        icon={faFacebookF}
        className={className}
        style={{ color: "#1877F2" }}
      />
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full text-white ${sizeMap[size]} ${className || ""}`}
      style={{ backgroundColor: "#1877F2" }}
    >
      <FontAwesomeIcon icon={faFacebookF} />
    </span>
  );
}

/** X (Twitter) — black badge, white mark */
export function XIcon({ className, branded = true, size = "md" }: IconProps) {
  if (!branded) {
    return (
      <FontAwesomeIcon
        icon={faXTwitter}
        className={className}
        style={{ color: "#000000" }}
      />
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full text-white border border-black/10 ${sizeMap[size]} ${className || ""}`}
      style={{ backgroundColor: "#000000" }}
    >
      <FontAwesomeIcon icon={faXTwitter} />
    </span>
  );
}

/** WhatsApp — #25D366 */
export function WhatsAppIcon({ className, branded = true, size = "md" }: IconProps) {
  if (!branded) {
    return (
      <FontAwesomeIcon
        icon={faWhatsapp}
        className={className}
        style={{ color: "#25D366" }}
      />
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full text-white ${sizeMap[size]} ${className || ""}`}
      style={{ backgroundColor: "#25D366" }}
    >
      <FontAwesomeIcon icon={faWhatsapp} />
    </span>
  );
}

export function InstagramLink({
  href,
  size = "md",
  className,
}: {
  href: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <BrandBadge
      href={href}
      label="Instagram"
      size={size}
      className={className}
      style={{
        background:
          "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
      }}
    >
      <FontAwesomeIcon icon={faInstagram} />
    </BrandBadge>
  );
}

export function FacebookLink({
  href,
  size = "md",
  className,
}: {
  href: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <BrandBadge
      href={href}
      label="Facebook"
      size={size}
      className={className}
      style={{ backgroundColor: "#1877F2" }}
    >
      <FontAwesomeIcon icon={faFacebookF} />
    </BrandBadge>
  );
}

export function XLink({
  href,
  size = "md",
  className,
}: {
  href: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <BrandBadge
      href={href}
      label="X / Twitter"
      size={size}
      className={className}
      style={{ backgroundColor: "#000000" }}
    >
      <FontAwesomeIcon icon={faXTwitter} />
    </BrandBadge>
  );
}

export function WhatsAppLink({
  href,
  size = "lg",
  className,
}: {
  href: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <BrandBadge
      href={href}
      label="Chat on WhatsApp"
      size={size}
      className={`shadow-lg ${className || ""}`}
      style={{ backgroundColor: "#25D366" }}
    >
      <FontAwesomeIcon icon={faWhatsapp} />
    </BrandBadge>
  );
}
