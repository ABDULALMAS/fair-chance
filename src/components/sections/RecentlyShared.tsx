const RECENT = [
  { name: "Ananya", state: "Bihar" },
  { name: "Rohit", state: "Rajasthan" },
  { name: "Meera", state: "Kerala" },
  { name: "Arjun", state: "Karnataka" },
  { name: "Fatima", state: "Telangana" },
  { name: "Karthik", state: "Tamil Nadu" },
  { name: "Priya", state: "Maharashtra" },
  { name: "Aditya", state: "Uttar Pradesh" },
  { name: "Neha", state: "West Bengal" },
  { name: "Tenzing", state: "Sikkim" },
  { name: "Rashid", state: "Jammu & Kashmir" },
  { name: "Divya", state: "Kerala" },
];

export function RecentlyShared() {
  const items = [...RECENT, ...RECENT];
  return (
    <div className="relative overflow-hidden border-y border-border/50 bg-card/40 py-4 backdrop-blur">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap pr-8 will-change-transform">
        {items.map((r, i) => (
          <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-india-green" />
            <span>
              <span className="font-medium text-foreground">{r.name}</span>
              {" from "}
              <span className="font-medium text-foreground">{r.state}</span>
              {" shared "}
              {r.name.endsWith("a") ? "her" : "his"} dream
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
