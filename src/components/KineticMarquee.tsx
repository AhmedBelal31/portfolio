const TOP_ROW = [
  'Flutter Engineering',
  'ASP.NET Core Web API',
  'Clean Architecture',
  'Offline-First Sync',
  'SQL Server & EF Core',
  'Real-Time SignalR',
];

const BOTTOM_ROW = [
  'C# 12',
  'DART',
  'CUBIT & BLOC',
  'JWT AUTH',
  'HIVE CACHE',
  'DIO INTERCEPTORS',
  'SOLID PRINCIPLES',
  'CI/CD PIPELINES',
  'SUPABASE',
  'FIREBASE FCM',
];

export function KineticMarquee() {
  return (
    <div className="marquee-band" aria-label="Core engineering capabilities">
      <div className="marquee-track">
        {[...TOP_ROW, ...TOP_ROW].map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span>{item}</span>
            <span className="marquee-sep" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>

      <div className="marquee-track reverse">
        {[...BOTTOM_ROW, ...BOTTOM_ROW].map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item mono">
            <span>{item}</span>
            <span className="marquee-sep" aria-hidden="true">
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
