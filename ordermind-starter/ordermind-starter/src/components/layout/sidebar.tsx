"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Boxes, GitCompare, ClipboardList, FileText, LayoutDashboard, Network, Settings, Truck, WalletCards } from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/orders", label: "Orders", icon: ClipboardList },
  { href: "/suppliers", label: "Suppliers", icon: Truck },
  { href: "/materials", label: "Materials & batches", icon: Boxes },
  { href: "/impact", label: "Order impact graph", icon: Network },
  { href: "/finance", label: "Financial intelligence", icon: WalletCards },
  { href: "/recovery", label: "Recovery scenarios", icon: GitCompare },
  { href: "/documents", label: "Documents & AI", icon: FileText },
];

export function Sidebar() {
  const pathname = usePathname();
  return <><aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] flex-col border-r border-slate-800 bg-[#101d33] text-slate-200 md:flex">
    <div className="flex h-[76px] items-center gap-3 border-b border-white/10 px-6"><Image src="/brand/ordermind-mark.svg" alt="ORDERMIND" width={38} height={38}/><div><p className="text-[15px] font-bold tracking-[0.15em] text-white">ORDERMIND</p><p className="text-[10px] tracking-wide text-slate-400">MANUFACTURING INTELLIGENCE</p></div></div>
    <div className="px-4 pt-6"><p className="px-3 text-[10px] font-semibold tracking-[0.16em] text-slate-500">WORKSPACE</p><nav className="mt-3 space-y-1">{nav.map(({href,label,icon:Icon}) => { const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`)); return <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition ${active ? "bg-blue-600 text-white shadow-sm" : "text-slate-300 hover:bg-white/8 hover:text-white"}`}><Icon size={17} strokeWidth={1.8}/><span>{label}</span></Link>; })}</nav></div>
    <div className="mt-auto p-4"><div className="rounded-xl border border-white/10 bg-white/5 p-3"><div className="flex items-center gap-2 text-xs font-semibold text-emerald-300"><Activity size={14}/> SYSTEM STATUS</div><p className="mt-2 text-xs leading-5 text-slate-400">Starter workspace · Demo mode</p></div><Link href="/settings" className="mt-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/8"><Settings size={17}/>Settings</Link></div>
  </aside><nav aria-label="Mobile navigation" className="sticky top-[76px] z-10 flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2 md:hidden">{nav.map(({href,label,icon:Icon}) => { const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`)); return <Link key={href} href={href} className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${active ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}><Icon size={15}/>{label}</Link>; })}</nav></>;
}
