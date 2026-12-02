import HydrationReady from "@/components/lr/HydrationReady";

/** Re-mounts on every navigation, so each page fades and rises in (.page-in in app/lr.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-in">
      {children}
      <HydrationReady />
    </div>
  );
}
