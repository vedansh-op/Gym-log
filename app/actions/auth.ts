"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { env } from "@/lib/env";
import { loginSchema, signupSchema } from "@/lib/validation";

export type AuthState={error:string};
export async function signupAction(_prev:AuthState,formData:FormData):Promise<AuthState>{
  const parsed=signupSchema.safeParse({username:formData.get("username"),displayName:formData.get("displayName"),password:formData.get("password")});
  if(!parsed.success)return {error:parsed.error.issues[0]?.message??"Check the details and try again."};
  const {username,displayName,password}=parsed.data;
  const headerStore=await headers();
  const forwarded=headerStore.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip=forwarded||headerStore.get("x-real-ip")||"unknown";
  const admin=createAdminClient();
  const {data:allowed,error:rateError}=await admin.rpc("consume_signup_attempt",{p_ip:ip});
  if(rateError || allowed!==true)return {error:"Too many signup attempts. Please try again later."};
  const {data:existing,error:lookupError}=await admin.from("profiles").select("id").eq("username",username).maybeSingle();
  if(lookupError)return {error:"Unable to validate username. Please try again."};
  if(existing)return {error:"That username is already taken."};
  const supabase=await createClient();
  const {error}=await supabase.auth.signUp({email:username+"@ironlog.local",password,options:{data:{username,display_name:displayName}}});
  if(error)return {error:error.message.includes("already")?"That username is already registered.":"Could not create your account. Please try again."};
  redirect("/pending");
}
export async function loginAction(_prev:AuthState,formData:FormData):Promise<AuthState>{
  const parsed=loginSchema.safeParse({username:formData.get("username"),password:formData.get("password")});
  if(!parsed.success)return {error:"Enter a valid username and password."};
  const {username,password}=parsed.data;
  const supabase=await createClient();
  const {error}=await supabase.auth.signInWithPassword({email:username+"@ironlog.local",password});
  if(error)return {error:"Incorrect username or password."};
  const {data:{user}}=await supabase.auth.getUser();
  const {data:profile}=await supabase.from("profiles").select("status,is_active").eq("id",user!.id).maybeSingle();
  if(!profile || profile.status==="pending")redirect("/pending");
  if(profile.status!=="active"||!profile.is_active){await supabase.auth.signOut();redirect("/blocked");}
  redirect("/dashboard");
}
export async function logoutAction(){const supabase=await createClient();await supabase.auth.signOut();redirect("/login");}
