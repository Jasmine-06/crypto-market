"use client";

import { useQuery } from "@tanstack/react-query";
import { pricesActions } from "@/api-actions/prices";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
} from "recharts";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from "@/components/ui/chart";

const chartConfig = {
  price: {
    label: "Price",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

export function PriceChart({ coinId, range = "24H" }: { coinId: string, range?: string }) {
  const { data: history, isLoading } = useQuery({
    queryKey: ["price-history", coinId, range],
    queryFn: () => pricesActions.getHistory(coinId, range).then(res => res.data),
    refetchInterval: 60000, 
  });

  if (isLoading) return <Skeleton className="h-[400px] w-full rounded-xl" />;

  const chartData = history?.map((item: any) => {
    const date = new Date(item.timestamp);
    const timeFormat = range === "1H" || range === "24H" ? "HH:mm" : "MMM dd";
    
    return {
      time: format(date, timeFormat),
      price: item.price,
    };
  }) || [];

  return (
    <div className="w-full mt-6">
      <ChartContainer config={chartConfig} className="h-[400px] w-full">
        <AreaChart data={chartData} margin={{ left: -20, right: 12, top: 12, bottom: 12 }}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-muted/30" />
          <XAxis 
            dataKey="time" 
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            className="text-[10px] font-bold uppercase text-muted-foreground"
          />
          <YAxis 
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            className="text-[10px] font-bold text-muted-foreground"
            tickFormatter={(value) => `$${value}`}
            domain={['auto', 'auto']}
          />
          <ChartTooltip 
            cursor={{ stroke: "var(--primary)", strokeWidth: 1 }}
            content={<ChartTooltipContent hideLabel />} 
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="var(--primary)" 
            strokeWidth={2.5}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            animationDuration={1000}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
