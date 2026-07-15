import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-6 text-foreground">
      <div className="max-w-xl text-center">
        <div className="mb-8 flex justify-center">
          <Logo href={null} />
        </div>
        <p className="eyebrow justify-center">404 / Page not found</p>
        <h1 className="mt-4 font-heading text-5xl font-bold tracking-[-0.04em] sm:text-7xl">
          This page is out of stock.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist. Head back to explore our
          pharmaceutical products and what MG Laboratories stands for.
        </p>
        <Button asChild size="lg" className="btn-lg mt-8">
          <Link href="/">
            <ArrowLeft aria-hidden="true" /> Back to home
          </Link>
        </Button>
      </div>
    </main>
  );
}
