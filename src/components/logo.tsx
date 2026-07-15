import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/base-path";

type LogoProps = {
  className?: string;
  withWordmark?: boolean;
  href?: string | null;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-8", className)}
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="currentColor" opacity="0.12" />
      <path
        d="M20 9v22M9 20h22"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="20" cy="20" r="5.4" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className, withWordmark = true, href = "/" }: LogoProps) {
  const mark = (
    <>
      <LogoMark className="shrink-0" />
      {withWordmark ? (
        <span className="font-heading text-[1.05rem] font-bold tracking-[-0.03em]">
          MG <span className="text-brand">Laboratories</span>
        </span>
      ) : null}
    </>
  );

  if (href === null) {
    return (
      <span className={cn("brand-mark", className)}>
        {mark}
      </span>
    );
  }

  return (
    <a href={withBasePath(href)} className={cn("brand-mark", className)}>
      {mark}
    </a>
  );
}
