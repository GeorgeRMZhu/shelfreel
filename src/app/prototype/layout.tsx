import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PrototypeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-secondary/20">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-lg">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-display tracking-tight">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-primary text-[10px] font-bold text-primary-foreground">
              SR
            </span>
            ShelfReel
            <Badge variant="outline" className="ml-2 text-[10px]">
              Prototype
            </Badge>
          </Link>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden md:inline">
              This is a clickable prototype with mock data. No real videos are rendered.
            </span>
            <Link
              href="/"
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              Back to site
            </Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
