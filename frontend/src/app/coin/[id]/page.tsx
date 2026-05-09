"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";
import { pricesActions } from "@/api-actions/prices";
import { PriceChart } from "./_components/price-chart";
import { AlertForm } from "./_components/alert-form";
import { ArrowUpRight, ArrowDownRight, Globe, Info, TrendingUp, BarChart3, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function CoinDetailPage() {
  const params = useParams();
  const coinId = params.id as string;

  const [range, setRange] = useState("24H");

  const { data: coins, isLoading } = useQuery({
    queryKey: ["prices"],
    queryFn: () => pricesActions.getLive().then(res => res.data),
  });

  const coin = coins?.find((c: any) => c.id === coinId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 pt-32 space-y-8">
        <Skeleton className="h-20 w-1/3" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Skeleton className="h-[500px] lg:col-span-2" />
          <Skeleton className="h-[500px]" />
        </div>
      </div>
    );
  }

  if (!coin) {
    return <div className="container mx-auto px-4 pt-32 text-center font-bold">Coin not found.</div>;
  }

  const isPositive = coin.priceChangePercentage24h > 0;

  return (
    <div className="container mx-auto px-4 pt-32 pb-20">
      {/* ... Header ... */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-12">
        <div className="flex items-center gap-6">
          <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden bg-card border-2 border-border/50 flex items-center justify-center p-3 shadow-2xl transition-transform hover:scale-105">
            {coin.image ? (
              <Image src={coin.image} alt={coin.name} fill className="object-contain p-2" />
            ) : (
              <span className="font-bold text-2xl">{coin.symbol.toUpperCase()}</span>
            )}
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl md:text-5xl font-black tracking-tight">{coin.name}</h1>
              <span className="px-2.5 py-1 rounded-lg bg-muted/50 text-muted-foreground text-xs font-black uppercase tracking-wider border border-border/30">
                {coin.symbol}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
              <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-secondary/30">
                <Globe size={12} className="text-primary" /> Rank #1
              </span>
              <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-secondary/30">
                <TrendingUp size={12} className="text-primary" /> 24h Vol: $42.5B
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end">
          <div className="text-4xl md:text-6xl font-black font-mono tracking-tighter mb-2">
            ${coin.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div className={cn(
            "flex items-center gap-1.5 font-black text-base px-3 py-1.5 rounded-full border",
            isPositive 
              ? "text-emerald-500 bg-emerald-500/5 border-emerald-500/20" 
              : "text-red-500 bg-red-500/5 border-red-500/20"
          )}>
            {isPositive ? <ArrowUpRight size={20} strokeWidth={3} /> : <ArrowDownRight size={20} strokeWidth={3} />}
            {Math.abs(coin.priceChangePercentage24h).toFixed(2)}% (24h)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-10">
          {/* Chart Container */}
          <div className="p-8 rounded-3xl border bg-card/40 backdrop-blur-md shadow-sm border-border/40 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-50 pointer-events-none" />
            
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div className="space-y-1">
                <h3 className="font-black text-2xl flex items-center gap-2 tracking-tight">
                  <BarChart3 className="text-primary" size={24} />
                  Price Trend
                </h3>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest opacity-70">Real-time performance</p>
              </div>
              <div className="flex gap-1.5 bg-muted/30 p-1 rounded-xl border border-border/50">
                {["1H", "24H", "7D", "1M", "1Y"].map((t) => (
                  <button 
                    key={t} 
                    onClick={() => setRange(t)}
                    className={cn(
                      "px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest transition-all",
                      t === range 
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <PriceChart coinId={coinId} range={range} />
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Market Cap", value: `$${(coin.marketCap / 1e9).toFixed(2)}B`, icon: Globe, desc: "Total market value" },
              { label: "All Time High", value: "$93,421.00", icon: TrendingUp, desc: "Record peak price" },
              { label: "Supply", value: "19.7M BTC", icon: Info, desc: "Circulating assets" },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl border bg-card/30 backdrop-blur-sm space-y-3 transition-all hover:border-primary/30 hover:bg-card/50 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <stat.icon size={18} className="text-primary" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</span>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-black tracking-tight">{stat.value}</div>
                  <p className="text-[10px] font-bold text-muted-foreground/60">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-8 sticky top-28">
          <AlertForm coinId={coinId} />

          <div className="p-8 rounded-3xl border bg-gradient-to-b from-primary/10 to-transparent border-primary/20 space-y-6 relative overflow-hidden group">
            <div className="absolute -right-12 -top-12 w-32 h-32 bg-primary/10 rounded-full blur-3xl transition-all group-hover:scale-150" />
            
            <div className="space-y-2 relative z-10">
              <h4 className="font-black text-xl flex items-center gap-2 tracking-tight">
                <CreditCard size={22} className="text-primary" />
                Quick Trade
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                Connect your institutional wallet to execute zero-fee trades for {coin.name}.
              </p>
            </div>
            
            <Button className="w-full h-12 rounded-xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 group-hover:scale-[1.02] active:scale-[0.98] transition-all">
              Buy {coin.symbol.toUpperCase()}
            </Button>
            
            <div className="flex items-center justify-center gap-4 pt-2">
              {['Visa', 'Mastercard', 'Bank'].map((method) => (
                <div key={method} className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/50 border border-border/30 px-2 py-1 rounded-md">
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
