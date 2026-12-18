import Link from "next/link";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <div className="wrap section max-w-3xl">
      <h1>Page not found</h1>
      <p className="mt-4 text-muted">The page you are looking for does not exist or has moved.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href={site.pagePath} className="btn-teal">Go to dental treatment page</Link>
        <a href={site.coordinator.phoneHref} className="btn-secondary">Call {site.coordinator.phoneDisplay}</a>
      </div>
    </div>
  );
}
