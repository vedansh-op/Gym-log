"use client";
import { useActionState } from "react";
import Link from "next/link";
import { signupAction,type AuthState } from "@/app/actions/auth";
const initialState:AuthState={error:""};
export function SignupForm(){const [state,action,pending]=useActionState(signupAction,initialState);return <form action={action} className="space-y-4"><label className="block text-sm">Username<input className="field mt-2" name="username" minLength={3} maxLength={20} autoComplete="username" required/></label><label className="block text-sm">Display name<input className="field mt-2" name="displayName" maxLength={60} autoComplete="name" required/></label><label className="block text-sm">Password<input className="field mt-2" name="password" type="password" minLength={8} autoComplete="new-password" required/></label>{state.error&&<p role="alert" className="text-sm text-red-400">{state.error}</p>}<button className="button w-full" disabled={pending}>{pending?"Creating account…":"Create account"}</button><p className="muted text-center text-sm">Already registered? <Link className="text-orange-400" href="/login">Log in</Link></p></form>;}
