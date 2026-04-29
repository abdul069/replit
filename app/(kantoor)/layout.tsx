/**
 * Kantoor-app layout: sidebar + topbar.
 * Wordt volledig uitgewerkt in milestone 4.
 */
export default function KantoorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-background">{children}</div>;
}
