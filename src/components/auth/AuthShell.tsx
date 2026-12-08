import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import { getHeroProduct } from "@/lib/products";

interface AuthShellProps {
  heading: string;
  lead: string;
  children: React.ReactNode;
}

/** Split-screen layout shared by the login and register pages. */
export default function AuthShell({ heading, lead, children }: AuthShellProps) {
  const product = getHeroProduct();

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-12">
      <aside className="relative hidden overflow-hidden bg-ink text-paper lg:col-span-5 lg:block">
        <div className="absolute inset-0 opacity-60">
          <SafeImage src={product.image} alt="" fill sizes="42vw" className="object-cover" />
        </div>
        <div className="relative flex h-full flex-col justify-between bg-gradient-to-t from-ink via-ink/40 to-transparent p-10">
          <Link href="/" className="font-display text-2xl font-extrabold tracking-tighter">
            volta<span className="ml-0.5 inline-block h-2.5 w-2.5 bg-volt" aria-hidden />
          </Link>
          <p className="font-display text-5xl font-extrabold leading-[0.9] tracking-tighter xl:text-6xl">{heading}</p>
        </div>
      </aside>

      <section className="flex items-center px-5 py-12 md:px-10 lg:col-span-7 lg:px-20">
        <div className="w-full max-w-md">
          <h1 className="font-display text-4xl font-extrabold leading-none tracking-tighter md:text-5xl">{heading}</h1>
          <p className="mt-3 text-steel">{lead}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  );
}
