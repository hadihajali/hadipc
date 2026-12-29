import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "HadiPC | Hadi Al Hajali", description: "Independent portfolio project by Hadi Al Hajali." };
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="de"><body>{children}</body></html>;}
