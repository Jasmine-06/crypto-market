import { Navbar } from "@/components/navbar";
import { PriceTable } from "./dashboard/_components/price-table";
import { TrendingUp, Shield, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 pt-24 pb-12 px-4 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.08)_0,transparent_70%)] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />

        <div className="container mx-auto max-w-7xl relative">
          {/* Hero Section */}
          <div className="flex flex-col items-center text-center mb-20 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold animate-in fade-in slide-in-from-bottom-3 duration-700">
              <Zap size={14} className="fill-primary" />
              <span>Real-Time Intelligence Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Master the Market with <br />
              <span className="text-primary bg-clip-text">Crypo Precision.</span>
            </h1>
            
            <p className="max-w-2xl text-lg md:text-xl text-muted-foreground font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
              Experience the world's most advanced cryptocurrency tracking dashboard. 
              Real-time WebSocket data, intelligent alerts, and institutional-grade portfolio management.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Link href="/register">
                <Button size="lg" className="rounded-full px-10 h-14 text-base font-bold shadow-2xl shadow-primary/30 transition-transform hover:scale-105 active:scale-95">
                  Launch Terminal
                </Button>
              </Link>
              <Link href="/docs">
                <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-base font-bold backdrop-blur-sm border-white/10 hover:bg-white/5">
                  View Features
                </Button>
              </Link>
            </div>

            {/* Stats/Features Mini */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 w-full max-w-4xl animate-in fade-in slide-in-from-bottom-7 duration-1000 delay-500">
              {[
                { icon: TrendingUp, label: "Live Market Data", sub: "100ms Updates" },
                { icon: Shield, label: "Bank-Grade Security", sub: "AES-256 Auth" },
                { icon: Zap, label: "Instant Alerts", sub: "Push & Webhooks" },
                { icon: Globe, label: "Global Coverage", sub: "1,000+ Assets" },
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon size={20} className="text-primary" />
                  </div>
                  <div className="text-xs font-bold">{feature.label}</div>
                  <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{feature.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Table Section */}
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="text-primary" />
                Live Market Activity
              </h2>
              <div className="text-sm font-bold text-muted-foreground">
                Updated: Just now
              </div>
            </div>
            
            <PriceTable />
          </div>
        </div>
      </main>
    </div>
  );
}
