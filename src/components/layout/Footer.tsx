import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { IMAGE_COPYRIGHT_NOTICE } from "@/lib/image-protection";

export function Footer() {
  return (
    <footer className="workshop-footer">
      <div className="site-width footer-row">
        <Logo />
        <nav aria-label="Footer">
          <Link href="/what-we-source">Component index</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/confidentiality">Drawing confidentiality</Link>
        </nav>
        <p>{IMAGE_COPYRIGHT_NOTICE}</p>
      </div>
    </footer>
  );
}
