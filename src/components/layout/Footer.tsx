import { FOOTER_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-ink py-16">
      <Container>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 mb-12">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl text-white mb-2.5">FieldCall</p>
            <p className="text-[13px] text-white/30 max-w-[220px] leading-relaxed">
              Voice AI for home service businesses. Built for the trades.
            </p>
          </div>

          {/* Link columns */}
          <div className="flex gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/25 mb-4">
                Product
              </p>
              <div className="space-y-2.5">
                {FOOTER_LINKS.product.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block text-sm text-white/45 hover:text-white/85 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/25 mb-4">
                Trades
              </p>
              <div className="space-y-2.5">
                {FOOTER_LINKS.trades.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block text-sm text-white/45 hover:text-white/85 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/25 mb-4">
                Company
              </p>
              <div className="space-y-2.5">
                {FOOTER_LINKS.company.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block text-sm text-white/45 hover:text-white/85 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/22">
            &copy; {new Date().getFullYear()} FieldCall, Inc. All rights reserved.
          </p>
          <p className="text-xs text-white/22">Privacy &middot; Terms</p>
        </div>
      </Container>
    </footer>
  );
}
