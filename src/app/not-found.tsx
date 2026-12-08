import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <h1 className="font-display text-6xl font-extrabold tracking-tighter md:text-8xl">Page not found.</h1>
      <p className="mt-4 max-w-md text-steel">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="btn btn-volt mt-8 px-7 py-4 text-base">
        Back to the homepage
      </Link>
    </div>
  );
}
