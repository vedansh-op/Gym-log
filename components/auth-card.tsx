import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
export function AuthCard({title,subtitle,children}:{title:string;subtitle:string;children:ReactNode}){return <main className="flex min-h-screen items-center justify-center px-4 py-10"><section className="surface w-full max-w-md p-6 sm:p-8"><Brand/><div className="mt-8"><h1 className="text-2xl font-bold">{title}</h1><p className="muted mt-2 text-sm">{subtitle}</p></div><div className="mt-6">{children}</div></section></main>;}
