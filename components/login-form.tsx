"use client";
import { useActionState } from "react";
import Link from "next/link";
import { loginAction,type AuthState } from "@/app/actions/auth";
const initialState:AuthState={error:""};
export function LoginForm(){const [state,action,pending]=useActionState(loginAction,initialState);return <form action={action} className="space-y-4"><label className="block text-sm">Username<input className="field mt-2" name="username" autoComplete="username" required/></label><label className="block text-sm">Password<input className="field mt-2" name="password" type="password" autoComplete="current-password" required/></label>{state.error&&<p role="alert" className="text-sm text-red-400">{state.error}</p>}<button className="button w-full" disabled={pending}>{pending?"Signing in…":"Log in"}</button><p className="muted text-center text-sm">New to Iron Log? <Link className="text-orange-400" href="/signup">Create account</Link></p></form>;}
