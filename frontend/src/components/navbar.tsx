"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Wallet, User, LogOut, LayoutDashboard, Circle, TrendingUp, BellOff } from "lucide-react";
import Cookies from "js-cookie";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ModeToggle } from "./mode-toggle";
import { useSocket } from "@/hooks/use-socket";
import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationsActions } from "@/api-actions/notifications";
import { useAuthStore } from "@/store/auth-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { SearchCoins } from "./search-coins";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const { isLoggedIn, logout } = useAuthStore();
  const { socket } = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    setMounted(true);
  }, []);

  const { data: notificationsData } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => notificationsActions.list().then(res => res.data),
    enabled: isLoggedIn && mounted,
  });

  const markReadMutation = useMutation({
    mutationFn: (id: string) => notificationsActions.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  useEffect(() => {
    if (!socket || !mounted) return;

    const handleAlert = () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    };

    socket.on("alert_triggered", handleAlert);
    return () => {
      socket.off("alert_triggered", handleAlert);
    };
  }, [socket, queryClient, mounted]);

  const hasUnread = notificationsData?.some(n => !n.isRead) ?? false;
  const notifications = (notificationsData ?? []).filter(n => !n.isRead);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const navItems = [
    { name: "Market", href: "/", icon: LayoutDashboard },
    { name: "Alerts", href: "/alerts", icon: Bell },
  ];

  if (!mounted) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-xl border-border/40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <Image src="/logo.svg" alt="Crypo Logo" width={32} height={32} />
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-xl border-border/40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Image src="/logo.svg" alt="Crypo Logo" width={32} height={32} />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-bold transition-all duration-200",
                    isActive 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <item.icon size={16} strokeWidth={2.5} />
                    {item.name}
                  </div>
                  {isActive && (
                    <span className="absolute inset-x-4 bottom-[-17px] h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(var(--primary),0.3)]" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex-1 max-w-sm mx-4 hidden lg:block">
          <SearchCoins />
        </div>

        <div className="flex items-center gap-2">
          <div className="lg:hidden">
            <SearchCoins />
          </div>
          <ModeToggle />
          
          {isLoggedIn && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative rounded-xl hover:bg-accent/50">
                  <Bell size={20} strokeWidth={2} />
                  {hasUnread && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-background animate-pulse" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 rounded-2xl p-2 shadow-xl border-border/50">
                <div className="flex items-center justify-between px-3 py-2">
                  <DropdownMenuLabel className="font-black text-xs uppercase tracking-widest p-0">Notifications</DropdownMenuLabel>
                  {hasUnread && (
                    <button 
                      onClick={() => notificationsActions.markAllAsRead().then(() => queryClient.invalidateQueries({ queryKey: ["notifications"] }))}
                      className="text-[9px] font-black uppercase tracking-tighter text-primary hover:underline"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
                <DropdownMenuSeparator />
                {notifications.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <BellOff size={24} className="mx-auto text-muted-foreground/30" />
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">All caught up!</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <DropdownMenuItem 
                      key={notif.id} 
                      className="rounded-xl p-3 cursor-pointer mb-1 transition-colors bg-primary/5 hover:bg-primary/10"
                      onClick={() => markReadMutation.mutate(notif.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "mt-1 p-1.5 rounded-lg",
                          !notif.isRead ? "bg-primary/20" : "bg-muted"
                        )}>
                          <TrendingUp size={14} className={!notif.isRead ? "text-primary" : "text-muted-foreground"} />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-black leading-none flex items-center gap-2">
                            {notif.title}
                            {!notif.isRead && <span className="w-1.5 h-1.5 bg-primary rounded-full" />}
                          </p>
                          <p className="text-[10px] text-muted-foreground font-medium">
                            {notif.message}
                          </p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  ))
                )}
                <DropdownMenuSeparator />
                <Link href="/alerts">
                  <DropdownMenuItem className="justify-center text-[10px] font-black uppercase tracking-widest py-2 hover:bg-primary/5 hover:text-primary">
                    Manage Alerts
                  </DropdownMenuItem>
                </Link>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <div className="h-4 w-px bg-border mx-1 hidden sm:block" />

          {isLoggedIn ? (
            <div className="flex items-center gap-1">
              <Link href="/profile">
                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-accent/50">
                  <User size={20} strokeWidth={2} />
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-xl hover:bg-red-500/10 hover:text-red-500"
                onClick={handleLogout}
              >
                <LogOut size={20} strokeWidth={2} />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" className="rounded-xl font-bold text-sm">Login</Button>
              </Link>
              <Link href="/register">
                <Button className="rounded-xl font-bold text-sm bg-primary hover:bg-primary/90">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}