import Link from "next/link";
import Image from "next/image";
import { Globe, Code, Briefcase, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card/30 backdrop-blur-xl mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image src="/logo.svg" alt="Crypo Logo" width={32} height={32} />
            </Link>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed">
              Institutional-grade cryptocurrency intelligence and portfolio management. 
              Built for precision, security, and real-time performance.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Globe size={18} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Code size={18} />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Briefcase size={18} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-widest text-primary">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-medium">
              <li><Link href="/" className="hover:text-foreground transition-colors">Market Terminal</Link></li>
              <li><Link href="/portfolio" className="hover:text-foreground transition-colors">Portfolio Tracking</Link></li>
              <li><Link href="/alerts" className="hover:text-foreground transition-colors">Intelligent Alerts</Link></li>
              <li><Link href="/api-docs" className="hover:text-foreground transition-colors">Public API</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-widest text-primary">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-medium">
              <li><Link href="#" className="hover:text-foreground transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Security Audit</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Stay Updated</h4>
            <p className="text-xs text-muted-foreground font-medium">
              Subscribe for weekly market insights and product updates.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-background border border-border rounded-lg px-3 py-2 text-xs w-full focus:outline-none focus:ring-1 focus:ring-primary transition-all"
              />
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-xs font-bold hover:opacity-90 transition-opacity">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:row items-center justify-between gap-4">
          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
            © 2026 Crypo Intelligence. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <Link href="#" className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4">Status: Optimal</Link>
            <Link href="#" className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4">v1.4.2-prod</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
