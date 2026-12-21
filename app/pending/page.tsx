import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { LogoutButton } from "@/components/logout-button";
export default function PendingPage(){return <AuthCard title="Approval pending" subtitle="Your account has been created successfully."><div className="space-y-4 text-sm"><p className="muted">An administrator needs to approve your account before you can access Iron Log.</p><div className="flex items-center justify-between"><Link className="text-orange-400" href="/login">Back to login</Link><LogoutButton/></div></div></AuthCard>;}
