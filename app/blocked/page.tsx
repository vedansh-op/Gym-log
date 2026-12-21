import { AuthCard } from "@/components/auth-card";
import { LogoutButton } from "@/components/logout-button";
export default function BlockedPage(){return <AuthCard title="Account unavailable" subtitle="This account is inactive or suspended."><div className="space-y-4 text-sm"><p className="muted">Contact an Iron Log administrator if you believe this is a mistake.</p><LogoutButton/></div></AuthCard>;}
