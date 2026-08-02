import Link from "next/link";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Gear", href: "/gear" },
];

const ACCOUNT_LINKS = [
  { label: "Login", href: "/auth/login" },
  { label: "Register", href: "/auth/register" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const Footer = ({ compact = false }: { compact?: boolean }) => {
  const year = new Date().getFullYear();

  if (compact) {
    return (
      <footer className="border-t border-border px-4 py-4 sm:px-6 lg:px-8">
        <p className="text-xs text-muted-foreground">
          &copy; {year} GearUp. All rights reserved.
        </p>
      </footer>
    );
  }

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-xs space-y-2">
            <span className="text-lg font-bold text-primary">GearUp</span>
            <p className="text-sm text-muted-foreground">
              Rent sports &amp; outdoor gear instantly — from local providers, to your next
              adventure.
            </p>
          </div>

          <div className="flex gap-12 sm:gap-16">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Explore</h3>
              <ul className="space-y-1.5">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium">Account</h3>
              <ul className="space-y-1.5">
                {ACCOUNT_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {year} GearUp. All rights reserved.
          </p>
          <ul className="flex gap-4">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
