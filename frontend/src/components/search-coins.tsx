"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, TrendingUp, History } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { pricesActions } from "@/api-actions/prices";
import { cn } from "@/lib/utils";
import type { CryptoPrice } from "@/types";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";

export function SearchCoins() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const [searchHistory, setSearchHistory] = React.useState<string[]>([]);

  const { data: prices } = useQuery({
    queryKey: ["prices"],
    queryFn: () => pricesActions.getLive().then((res) => res.data),
  });

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    
    // Load search history
    const saved = localStorage.getItem("coin_search_history");
    if (saved) {
      setSearchHistory(JSON.parse(saved));
    }
    
    return () => document.removeEventListener("keydown", down);
  }, []);

  const onSelect = (coinId: string) => {
    setOpen(false);
    
    // Update history
    const newHistory = [coinId, ...searchHistory.filter(h => h !== coinId)].slice(0, 5);
    setSearchHistory(newHistory);
    localStorage.setItem("coin_search_history", JSON.stringify(newHistory));
    
    router.push(`/coin/${coinId}`);
  };

  return (
    <>
      <Button
        variant="outline"
        className={cn(
          "relative h-9 w-full justify-start rounded-xl bg-muted/50 text-sm font-medium text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64 border-border/40 hover:bg-muted/80 hover:text-foreground"
        )}
        onClick={() => setOpen(true)}
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search coins...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <Kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-6 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a coin name or symbol..." />
        <CommandList className="max-h-[400px]">
          <CommandEmpty>No results found.</CommandEmpty>
          
          {searchHistory.length > 0 && (
            <CommandGroup heading="Recent Searches">
              {searchHistory.map((coinId) => {
                const coin = prices?.find((p: CryptoPrice) => p.id === coinId);
                return (
                  <CommandItem
                    key={`history-${coinId}`}
                    onSelect={() => onSelect(coinId)}
                    className="flex items-center gap-2 py-3 cursor-pointer"
                  >
                    <History size={16} className="text-muted-foreground" />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{coin?.name || coinId}</span>
                      <span className="text-[10px] text-muted-foreground uppercase">{coin?.symbol || ""}</span>
                    </div>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          )}

          <CommandGroup heading="Trending Coins">
            {prices?.map((coin: CryptoPrice) => (
              <CommandItem
                key={coin.id}
                onSelect={() => onSelect(coin.id)}
                className="flex items-center justify-between py-3 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-muted flex items-center justify-center">
                    <img src={coin.image} alt={coin.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">{coin.name}</span>
                    <span className="text-[10px] text-muted-foreground uppercase font-medium">{coin.symbol}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black">${coin.currentPrice.toLocaleString()}</div>
                  <div className={cn(
                    "text-[10px] font-bold",
                    coin.priceChangePercentage24h >= 0 ? "text-green-500" : "text-red-500"
                  )}>
                    {coin.priceChangePercentage24h >= 0 ? "+" : ""}{coin.priceChangePercentage24h.toFixed(2)}%
                  </div>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
