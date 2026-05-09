"use client";

import { useQuery } from "@tanstack/react-query";
import { alertsActions } from "@/api-actions/alerts";
import { pricesActions } from "@/api-actions/prices";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Bell, BellOff, ArrowUpRight, ArrowDownRight, Globe } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function AlertsPage() {
  const { data: alerts, isLoading: alertsLoading } = useQuery({
    queryKey: ["alerts"],
    queryFn: () => alertsActions.list().then(res => res.data),
  });

  const { data: prices } = useQuery({
    queryKey: ["prices"],
    queryFn: () => pricesActions.getLive().then(res => res.data),
  });

  if (alertsLoading) {
    return (
      <div className="container mx-auto px-4 pt-32 space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-[400px] w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pt-32 pb-20">
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight">Active Alerts</h1>
          <p className="text-muted-foreground font-medium">Manage your price notification triggers</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/5 border border-primary/10">
          <Bell className="text-primary" size={20} />
          <span className="text-sm font-bold">{alerts?.length || 0} Alerts Active</span>
        </div>
      </div>

      <div className="rounded-[2rem] border bg-card/30 backdrop-blur-xl overflow-hidden shadow-sm border-border/40">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border/40">
              <TableHead className="w-[250px] font-bold text-xs uppercase tracking-widest pl-8 py-6">Asset</TableHead>
              <TableHead className="font-bold text-xs uppercase tracking-widest py-6">Condition</TableHead>
              <TableHead className="font-bold text-xs uppercase tracking-widest py-6 text-right">Target Price</TableHead>
              <TableHead className="font-bold text-xs uppercase tracking-widest py-6 text-right">Current Price</TableHead>
              <TableHead className="font-bold text-xs uppercase tracking-widest py-6 text-center">Status</TableHead>
              <TableHead className="font-bold text-xs uppercase tracking-widest py-6 pr-8 text-right">Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center space-y-3 opacity-50">
                    <BellOff size={48} />
                    <p className="font-bold">No alerts set yet.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              alerts?.map((alert) => {
                const coin = prices?.find(p => p.id === alert.coinId);
                return (
                  <TableRow key={alert.id} className="group hover:bg-muted/30 border-border/50 transition-colors">
                    <TableCell className="pl-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-background border flex items-center justify-center p-2">
                          {coin?.image ? (
                            <Image src={coin.image} alt={alert.coinId} fill className="object-contain p-1.5" />
                          ) : (
                            <Globe size={18} className="text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-black tracking-tight capitalize">{alert.coinId}</span>
                          <span className="text-[10px] font-bold uppercase text-muted-foreground">{coin?.symbol || "---"}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border",
                        alert.condition === "above" 
                          ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/20" 
                          : "bg-red-500/5 text-red-500 border-red-500/20"
                      )}>
                        {alert.condition === "above" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        Price {alert.condition}
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono font-black text-lg">
                      ${alert.targetPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className="text-right font-mono font-bold text-muted-foreground">
                      ${coin?.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 }) || "---"}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={alert.isActive ? "default" : "secondary"} className="rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-tighter">
                        {alert.isActive ? "Monitoring" : "Triggered"}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-8 text-right text-xs font-bold text-muted-foreground">
                      {format(new Date(alert.createdAt), "MMM d, HH:mm")}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
