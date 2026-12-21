import { requireAdmin,type Profile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { Brand } from "@/components/brand";
import { LogoutButton } from "@/components/logout-button";
import { MemberActions } from "@/components/member-actions";

export default async function AdminPage(){
  await requireAdmin();
  const supabase=await createClient();
  const {data,error}=await supabase.from("profiles").select("id,username,display_name,role,status,is_active,created_at").order("created_at",{ascending:false});
  if(error)throw new Error("Could not load member accounts.");
  const members=(data??[]) as Profile[];
  const pending=members.filter((m)=>m.status==="pending");
  return <main className="mx-auto min-h-screen max-w-6xl px-4 py-8"><header className="flex items-center justify-between"><Brand/><LogoutButton/></header><div className="mt-10"><p className="text-sm font-semibold uppercase tracking-widest text-orange-400">Administration</p><h1 className="mt-2 text-3xl font-bold">Member management</h1><p className="muted mt-2">Review access requests and manage member accounts.</p></div><section className="mt-8"><h2 className="mb-4 text-xl font-bold">Pending approval ({pending.length})</h2><div className="space-y-3">{pending.length===0?<p className="surface muted p-5 text-sm">No pending requests.</p>:pending.map((member)=><article className="surface space-y-4 p-5" key={member.id}><div><p className="font-semibold">{member.display_name}</p><p className="muted text-sm">@{member.username} · {member.role}</p></div><MemberActions member={member}/></article>)}</div></section><section className="mt-10"><h2 className="mb-4 text-xl font-bold">All accounts ({members.length})</h2><div className="space-y-3">{members.map((member)=><article className="surface space-y-4 p-5" key={member.id}><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="font-semibold">{member.display_name}</p><p className="muted text-sm">@{member.username} · {member.role}</p></div><span className="rounded-full bg-zinc-800 px-3 py-1 text-xs capitalize">{member.status}{member.is_active?"":" · inactive"}</span></div><MemberActions member={member}/></article>)}</div></section></main>;
}
