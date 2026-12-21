import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
export default async function HomePage(){const {user,profile}=await getCurrentProfile();if(!user)redirect("/login");if(profile?.status==="pending")redirect("/pending");if(profile?.status!=="active"||!profile.is_active)redirect("/blocked");redirect("/dashboard");}
