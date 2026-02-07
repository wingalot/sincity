import Link from "next/link";
import { Gamepad2, Twitter, Instagram, Twitch } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { Icon: Twitter, href: "#", name: "Twitter" },
    { Icon: Instagram, href: "#", name: "Instagram" },
    { Icon: Twitch, href: "#", name: "Twitch" },
  ];

  const legalLinks = [
    { href: "#", name: "Terms of Service" },
    { href: "#", name: "Privacy Policy" },
    { href: "#", name: "Contact Us" },
  ];

  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Gamepad2 className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold text-primary">
                Neon Arcade
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              The ultimate platform for live entertainment and gaming.
            </p>
          </div>

          <div className="md:justify-self-center">
            <h3 className="font-headline text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:justify-self-end">
            <h3 className="font-headline text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ Icon, href, name }) => (
                <Link
                  key={name}
                  href={href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                  aria-label={`Follow us on ${name}`}
                >
                  <Icon className="h-6 w-6 drop-shadow-[0_0_5px_hsl(var(--primary))] transition-all hover:drop-shadow-[0_0_10px_hsl(var(--primary))]" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Neon Arcade. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
