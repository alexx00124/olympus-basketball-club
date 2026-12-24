import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "gold" | "outline" | "outline-navy" | "navy";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  /** Reduce tamaño en móvil cuando el botón forma parte de un grupo de acciones. */
  inActions?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  gold: "border-gold bg-gold text-navy hover:bg-[#f0cb51] hover:text-navy",
  outline:
    "border-white/55 bg-transparent text-white hover:bg-white hover:text-navy",
  "outline-navy":
    "border-navy bg-transparent text-navy hover:bg-navy hover:text-white",
  navy: "border-navy bg-navy text-white hover:bg-navy-2",
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  inActions = false,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[53px] items-center justify-center gap-3 rounded-[2px] border px-[25px] py-[13px] text-center text-[13px] leading-[1.3] font-bold transition-colors ${
        variantClasses[variant]
      } ${
        inActions
          ? "max-[520px]:min-h-12 max-[520px]:gap-1.5 max-[520px]:px-3.5 max-[520px]:py-3 max-[520px]:text-xs"
          : ""
      }`}
    >
      {children}
      <ArrowUpRight size={16} aria-hidden className="shrink-0" />
    </Link>
  );
}
