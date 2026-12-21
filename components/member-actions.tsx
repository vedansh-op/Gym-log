import { approveMemberAction,rejectMemberAction,reactivateMemberAction,suspendMemberAction,resetMemberPasswordAction } from "@/app/actions/admin";
import type { Profile } from "@/lib/auth";

export function MemberActions({member}:{member:Profile}){
  return <div className="flex flex-wrap gap-2">
    {member.status==="pending"&&<><form action={approveMemberAction}><input type="hidden" name="userId" value={member.id}/><button className="button" type="submit">Approve</button></form><form action={rejectMemberAction}><input type="hidden" name="userId" value={member.id}/><button className="button button-secondary" type="submit">Reject</button></form></>}
    {member.status==="active"&&<form action={suspendMemberAction}><input type="hidden" name="userId" value={member.id}/><button className="button button-secondary" type="submit">Suspend</button></form>}
    {(member.status==="suspended"||!member.is_active)&&<form action={reactivateMemberAction}><input type="hidden" name="userId" value={member.id}/><button className="button" type="submit">Reactivate</button></form>}
    <form action={resetMemberPasswordAction} className="flex flex-wrap gap-2"><input type="hidden" name="userId" value={member.id}/><input className="field min-w-36" name="password" type="password" minLength={8} placeholder="New password" required/><button className="button button-secondary" type="submit">Reset password</button></form>
  </div>;
}
