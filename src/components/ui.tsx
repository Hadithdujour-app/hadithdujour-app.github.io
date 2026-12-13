import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { cx } from "@/lib/utils";

export function PageHeader({ title, subtitle, back, right }: { title: string; subtitle?: string; back?: { href?: string; label: string; onClick?: () => void }; right?: ReactNode }) {
  return (
    <header className="mb-7 animate-rise">
      {back && (back.onClick ? (
        <button type="button" onClick={back.onClick} className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
          <Icon name="back" className="h-4 w-4" /> {back.label}
        </button>
      ) : (
        <Link href={back.href ?? "/"} className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
          <Icon name="back" className="h-4 w-4" /> {back.label}
        </Link>
      ))}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="h-display text-[2rem] leading-tight md:text-4xl">{title}</h1>
          {subtitle && <p className="mt-1.5 max-w-xl text-[15px] text-muted">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  );
}

export function StatCard({ icon, label, value, hint, href, accent }: { icon: string; label: string; value: ReactNode; hint?: ReactNode; href?: string; accent?: boolean }) {
  const body = (
    <div className={cx("card h-full p-4 transition", href && "hover:-translate-y-0.5 hover:border-primary/40", accent && "border-gold/50")}>
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted">
        <Icon name={icon} className={cx("h-4 w-4", accent ? "text-gold" : "text-primary")} /> {label}
      </div>
      <div className="mt-2 font-display text-3xl font-semibold leading-none">{value}</div>
      {hint && <div className="mt-1.5 text-xs text-muted">{hint}</div>}
    </div>
  );
  return href ? <Link href={href} className="block">{body}</Link> : body;
}

export function Empty({ icon = "sparkle", title, children, action }: { icon?: string; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-12 text-center">
      <span className="mb-3 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <h2 className="font-display text-2xl">{title}</h2>
      {children && <p className="mt-2 max-w-sm text-[15px] text-muted">{children}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function MasteryBadge({ m }: { m: "learn" | "progress" | "memorized" }) {
  const map = {
    learn: ["À apprendre", "bg-soft text-muted border-line"],
    progress: ["En cours de mémorisation", "bg-gold/15 text-gold border-gold/40"],
    memorized: ["Mémorisé", "bg-ok/15 text-ok border-ok/30"],
  } as const;
  return <span className={cx("inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium", map[m][1])}>{map[m][0]}</span>;
}
