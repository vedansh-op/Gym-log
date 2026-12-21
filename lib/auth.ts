import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Profile = { id:string; username:string; display_name:string; role:"member"|"admin"; status:"pending"|"active"|"suspended"; is_active:boolean; created_at:string };

export async function getCurrentProfile() {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) return {supabase,user:null,profile:null as Profile|null};
  const {data}=await supabase.from("profiles").select("*").eq("id",user.id).maybeSingle();
  return {supabase,user,profile:data as Profile|null};
}
export async function requireActiveUser() {
  const result=await getCurrentProfile();
  if(!result.user) redirect("/login");
  if(!result.profile || result.profile.status==="pending") redirect("/pending");
  if(result.profile.status!=="active" || !result.profile.is_active) redirect("/blocked");
  return result as typeof result & {user:NonNullable<typeof result.user>;profile:Profile};
}
export async function requireAdmin() {
  const result=await requireActiveUser();
  if(result.profile.role!=="admin") redirect("/dashboard");
  return result;
}
export async function verifyAdminForAction() {
  const result=await getCurrentProfile();
  if(!result.user || !result.profile || result.profile.role!=="admin" || result.profile.status!=="active" || !result.profile.is_active) throw new Error("Administrator access required.");
  return result as typeof result & {user:NonNullable<typeof result.user>;profile:Profile};
}
