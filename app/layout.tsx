import type { Metadata,Viewport } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Iron Log",description:"Your personal strength training log.",applicationName:"Iron Log",manifest:"/manifest.webmanifest",icons:{icon:"/icons/icon.svg",apple:"/icons/icon.svg"}};
export const viewport:Viewport={themeColor:"#0B0B0F",width:"device-width",initialScale:1,maximumScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
