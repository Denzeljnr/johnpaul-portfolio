import HireStamp from "./HireStamp";

export default function Footer() {
  return (
    <footer className="wrap flex items-center justify-between gap-4 py-8 text-sm text-muted">
      <p>© {new Date().getFullYear()} Johnpaul Nwokocha</p>
      <HireStamp />
    </footer>
  );
}
