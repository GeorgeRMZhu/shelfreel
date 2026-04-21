import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-lg tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
            SR
          </span>
          ShelfReel
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link href="#how" className="transition-colors hover:text-foreground">
            How it works
          </Link>
          <Link href="#platforms" className="transition-colors hover:text-foreground">
            Platforms
          </Link>
          <Link href="#pricing" className="transition-colors hover:text-foreground">
            Pricing
          </Link>
          <Link href="/prototype" className="transition-colors hover:text-foreground">
            Live demo
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="#waitlist"
            className="hidden text-sm text-muted-foreground hover:text-foreground md:inline"
          >
            Join waitlist
          </Link>
          <Link href="/prototype" className={buttonVariants({ size: "sm" })}>
            Try the demo
          </Link>
        </div>
      </div>
    </header>
  );
}
