"use client";

import React from 'react'
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from './query-provider';
import { ThemeProvider } from './theme-provider';

import { SocketProvider } from './socket-provider';

export default function GlobalProvider({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
        >
            <QueryProvider>
                <SocketProvider>
                    <TooltipProvider>
                        {children}
                    </TooltipProvider>
                </SocketProvider>
            </QueryProvider>
        </ThemeProvider>
    )
}