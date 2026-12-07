import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { clsx } from "clsx";

interface Props {
  title: string;
  value: string;
  subtitle?: string;
  trend?: "up" | "down";
  href?: string;
}

export function KpiCard({ title, value, subtitle, trend, href }: Props) {
  const content = (
    <div className="bg-surface border border-border rounded-lg p-5 shadow-card hover:border-border/80 transition-colors">
      <div className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
        {title}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight">{value}</span>
        {trend === "up" && (
          <ArrowUpRight className="w-4 h-4 text-success" />
        )}
        {trend === "down" && (
          <ArrowDownRight className="w-4 h-4 text-success" />
        )}
      </div>
      {subtitle && (
        <p className="text-sm text-muted mt-2">{subtitle}</p>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  return content;
}
