import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let response=NextResponse.next({request});
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!url || !key) return response;
  const supabase=createServerClient(url,key,{cookies:{getAll:()=>request.cookies.getAll(),setAll(cookiesToSet){cookiesToSet.forEach(({name,value})=>request.cookies.set(name,value));response=NextResponse.next({request});cookiesToSet.forEach(({name,value,options})=>response.cookies.set(name,value,options));}}});
  const {data:{user}}=await supabase.auth.getUser();
  const path=request.nextUrl.pathname;
  const authPage=path==="/login" || path==="/signup";
  const publicPage=authPage || path==="/pending" || path==="/blocked";
  if(!user && !publicPage && path!=="/"){const target=request.nextUrl.clone();target.pathname="/login";return NextResponse.redirect(target);}
  if(user){
    const {data:profile}=await supabase.from("profiles").select("role,status,is_active").eq("id",user.id).maybeSingle();
    if(!profile){if(!authPage && path!=="/"){const target=request.nextUrl.clone();target.pathname="/blocked";return NextResponse.redirect(target);}}
    else if(profile.status==="pending"){if(path!=="/pending" && path!=="/blocked"){const target=request.nextUrl.clone();target.pathname="/pending";return NextResponse.redirect(target);}}
    else if(profile.status!=="active" || !profile.is_active){if(path!=="/blocked"){const target=request.nextUrl.clone();target.pathname="/blocked";return NextResponse.redirect(target);}}
    else {if(authPage || path==="/"){const target=request.nextUrl.clone();target.pathname="/dashboard";return NextResponse.redirect(target);}if(path.startsWith("/admin") && profile.role!=="admin"){const target=request.nextUrl.clone();target.pathname="/dashboard";return NextResponse.redirect(target);}}
  }
  return response;
}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|icons/).*)"]};
