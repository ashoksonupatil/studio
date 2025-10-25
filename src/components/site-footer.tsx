import { Computer, Github, Twitter } from "lucide-react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Computer className="h-6 w-6 text-primary hidden md:block" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left font-headline">
            TechWave eStore
          </p>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" target="_blank" rel="noreferrer">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-muted">
              <Twitter className="h-4 w-4" />
              <span className="sr-only">Twitter</span>
            </div>
          </Link>
          <Link href="#" target="_blank" rel="noreferrer">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-muted">
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </div>
          </Link>
        </div>
      </div>
    </footer>
  );
}
