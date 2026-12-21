"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { verifyAdminForAction } from "@/lib/auth";
import { adminPasswordSchema } from "@/lib/validation";

async function updateMember(formData:FormData,status:"pending"|"active"|"suspended",isActive:boolean){
  const {user}=await verifyAdminForAction();
  const userId=String(formData.get("userId")??"");
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId))throw new Error("Invalid member account.");
  if(!isActive && userId===user.id)throw new Error("You cannot suspend your own administrator account.");
  const supabase=await createClient();
  const {data:target}=await supabase.from("profiles").select("role").eq("id",userId).maybeSingle();
  if(!target)throw new Error("Member not found.");
  if(!isActive && target.role==="admin"){
    const {count,error:countError}=await supabase.from("profiles").select("id",{count:"exact",head:true}).eq("role","admin").eq("status","active").eq("is_active",true);
    if(countError || (count??0)<=1)throw new Error("You cannot suspend the last active administrator.");
  }
  const {data,error}=await supabase.from("profiles").update({status,is_active:isActive}).eq("id",userId).select("id").maybeSingle();
  if(error || !data)throw new Error("Could not update this member. Please try again.");
  revalidatePath("/admin");
}
export async function approveMemberAction(formData:FormData){await updateMember(formData,"active",true);}
export async function rejectMemberAction(formData:FormData){await updateMember(formData,"suspended",false);}
export async function suspendMemberAction(formData:FormData){await updateMember(formData,"suspended",false);}
export async function reactivateMemberAction(formData:FormData){await updateMember(formData,"active",true);}
export async function resetMemberPasswordAction(formData:FormData){
  await verifyAdminForAction();
  const parsed=adminPasswordSchema.safeParse({userId:formData.get("userId"),password:formData.get("password")});
  if(!parsed.success)throw new Error("Password must be at least 8 characters.");
  const admin=createAdminClient();
  const {error}=await admin.auth.admin.updateUserById(parsed.data.userId,{password:parsed.data.password});
  if(error)throw new Error("Could not reset this member's password.");
  revalidatePath("/admin");
}
