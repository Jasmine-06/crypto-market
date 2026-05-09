"use client";

import { useQuery } from "@tanstack/react-query";
import { pricesActions } from "@/api-actions/prices";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownRight, TrendingUp, Info, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { useSocket } from "@/hooks/use-socket";

export function PriceTable() {
  const { isConnected } = useSocket();
  const { data: coins, isLoading } = useQuery({
    queryKey: ["prices"],
    queryFn: () => pricesActions.getLive().then(res => res.data),
    refetchInterval: 10000, 
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border bg-card/30 backdrop-blur-xl overflow-hidden shadow-sm border-border/40">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-border/40">
            <TableHead className="w-[300px] font-black text-[10px] uppercase tracking-[0.2em] pl-8 py-6">
              <div className="flex items-center gap-2">
                Asset
                <Badge variant="outline" className={cn(
                  "text-[8px] uppercase font-bold px-1.5 h-4 border-border/50",
                  isConnected ? "text-emerald-500" : "text-red-500"
                )}>
                  {isConnected ? "Live" : "Offline"}
                </Badge>
              </div>
            </TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] py-6">Price</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] py-6 text-right">24h Change</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] py-6 text-right hidden md:table-cell">Market Cap</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] py-6 pr-8 text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {coins?.map((coin) => (
            <TableRow key={coin.id} className="group hover:bg-muted/30 border-border/40 transition-colors">
              <TableCell className="pl-8 py-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-background border border-border/50 flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
                    {coin.image ? (
                      <Image 
                        src={coin.image} 
                        alt={coin.name} 
                        fill 
                        className="object-contain p-1.5"
                      />
                    ) : (
                      <span className="font-bold text-xs">{coin.symbol.toUpperCase()}</span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-black tracking-tight">{coin.name}</span>
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">{coin.symbol}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="font-mono font-black text-base tracking-tight">
                  ${coin.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className={cn(
                  "inline-flex items-center gap-1 font-bold text-sm",
                  coin.priceChangePercentage24h > 0 ? "text-emerald-500" : "text-red-500"
                )}>
                  {coin.priceChangePercentage24h > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {Math.abs(coin.priceChangePercentage24h).toFixed(2)}%
                </div>
              </TableCell>
              <TableCell className="text-right hidden md:table-cell">
                <div className="font-mono font-bold text-xs text-muted-foreground">
                  ${(coin.marketCap / 1e9).toFixed(2)}B
                </div>
              </TableCell>
              <TableCell className="pr-8 text-right">
                <Link href={`/coin/${coin.id}`}>
                  <Button variant="ghost" size="sm" className="rounded-xl h-9 px-4 font-bold text-xs hover:bg-primary/5 hover:text-primary transition-all">
                    View Data
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
