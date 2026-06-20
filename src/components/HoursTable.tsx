import { businessHours } from "@/data/hours";

interface HoursTableProps {
  compact?: boolean;
  className?: string;
}

export default function HoursTable({ compact = false, className = "" }: HoursTableProps) {
  if (compact) {
    return (
      <div className={`font-body text-base space-y-1 ${className}`}>
        <div className="flex justify-between gap-8">
          <span className="text-foreground/70">Mon — Tue</span>
          <span>6:30am — 5:00pm</span>
        </div>
        <div className="flex justify-between gap-8">
          <span className="text-foreground/70">Wed — Sat</span>
          <span>6:30am — 8:30pm</span>
        </div>
        <div className="flex justify-between gap-8">
          <span className="text-foreground/70">Sunday</span>
          <span>6:30am — 5:00pm</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`font-body text-base space-y-2 ${className}`}>
      {businessHours.map((h) => (
        <div key={h.day} className="flex justify-between gap-8">
          <span className="text-foreground/70">{h.day}</span>
          <span>{h.open} — {h.close}</span>
        </div>
      ))}
    </div>
  );
}
