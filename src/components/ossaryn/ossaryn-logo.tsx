import { cn } from "@/lib/utils";

type OssarynLogoProps = {
  className?: string;
  showSubmark?: boolean;
};

export function OssarynLogo({ className, showSubmark = false }: OssarynLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 whitespace-nowrap shrink-0", className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="14" cy="14" r="12.25" stroke="currentColor" strokeWidth="1.35" opacity="0.85" />
        <path
          d="M14 20.75C14 14.5 16.5 9.8 20.5 7.75C19.8 13.1 17.6 17.5 14 20.75Z"
          fill="var(--color-sage)"
        />
        <path
          d="M14 20.75C14 15.6 11.7 11.7 8.1 9.9C8.6 14.4 10.7 18.1 14 20.75Z"
          fill="currentColor"
          opacity="0.92"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-bold tracking-[0.2em] uppercase">
          OSSARYN
        </span>
        {showSubmark && (
          <span className="mt-1 text-[0.62rem] font-medium tracking-[0.14em] uppercase opacity-75">
            Nutrition &amp; Wellness
          </span>
        )}
      </span>
    </span>
  );
}
