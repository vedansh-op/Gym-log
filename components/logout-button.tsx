"use client";
import { logoutAction } from "@/app/actions/auth";
export function LogoutButton(){return <form action={logoutAction}><button className="button button-secondary" type="submit">Log out</button></form>;}
