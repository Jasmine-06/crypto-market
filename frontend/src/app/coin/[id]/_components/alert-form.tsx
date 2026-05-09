"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { alertsActions } from "@/api-actions/alerts";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { BellRing, ShieldCheck } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  targetPrice: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Invalid price",
  }),
  condition: z.enum(["above", "below"]),
});

type FormValues = z.infer<typeof formSchema>;

export function AlertForm({ coinId }: { coinId: string }) {
  const queryClient = useQueryClient();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      condition: "above",
      targetPrice: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (values: { coinId: string; condition: "above" | "below"; targetPrice: number }) => 
      alertsActions.create(values),
    onSuccess: () => {
      toast.success("Alert created successfully!");
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
      form.reset();
    },
    onError: () => {
      toast.error("Failed to create alert. Make sure you are logged in.");
    }
  });

  async function onSubmit(values: FormValues) {
    mutation.mutate({
      coinId,
      condition: values.condition,
      targetPrice: parseFloat(values.targetPrice),
    });
  }

  return (
    <div className="p-8 rounded-3xl border bg-card/40 backdrop-blur-md border-border/40 space-y-6 shadow-sm">
      <div className="space-y-2">
        <div className="flex items-center gap-2 font-black text-xl tracking-tight">
          <BellRing className="text-primary" size={22} />
          Set Alert
        </div>
        <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-widest leading-relaxed opacity-70">
          Smart price monitoring for {coinId}.
        </p>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="condition"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Condition</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="rounded-xl h-12 font-bold bg-background/50 border-border/40 focus:ring-primary/20">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="rounded-xl border-border/50">
                    <SelectItem value="above" className="font-bold">Price Above</SelectItem>
                    <SelectItem value="below" className="font-bold">Price Below</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage className="text-[10px] font-bold" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="targetPrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Target Price ($)</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    step="0.01" 
                    placeholder="0.00" 
                    {...field} 
                    className="rounded-xl h-12 font-mono font-black text-lg bg-background/50 border-border/40 focus:ring-primary/20" 
                  />
                </FormControl>
                <FormMessage className="text-[10px] font-bold" />
              </FormItem>
            )}
          />
          <Button 
            type="submit" 
            disabled={mutation.isPending}
            className="w-full h-12 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all"
          >
            {mutation.isPending ? "Creating..." : "Activate Trigger"}
          </Button>
        </form>
      </Form>

      <div className="flex items-center justify-center gap-2 pt-2 opacity-50">
        <ShieldCheck size={12} className="text-primary" />
        <span className="text-[9px] font-black uppercase tracking-widest">Encrypted via Socket.io</span>
      </div>
    </div>
  );
}
