import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="text-primary text-5xl font-extrabold">404</p>
      <h1 className="text-foreground mt-3 text-xl font-bold">Page Not Found</h1>
      <p className="text-muted-foreground mt-2 text-sm">
        The product or page you are looking for may have moved or is no longer available.
      </p>
      <Link
        href="/"
        className="bg-primary mt-6 inline-block rounded-lg px-5 py-2.5 text-xs font-bold text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}
