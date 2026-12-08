import type { LucideIcon } from "lucide-react";
import { Construction } from "lucide-react";
import { PageHeading } from "@/components/ui/page-heading";

export function SectionPlaceholder({ title, description, icon: Icon = Construction, plannedItems }: { title: string; description: string; icon?: LucideIcon; plannedItems: string[] }) {
  return <div className="space-y-7"><PageHeading title={title} description={description}/><section className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 shadow-sm"><div className="mx-auto max-w-xl text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={25}/></span><h2 className="mt-4 text-lg font-semibold text-slate-900">Module scaffolded — implementation pending</h2><p className="mt-2 text-sm leading-6 text-slate-500">This route is intentionally visible so the repository structure is easy to navigate. Do not present it as a finished feature.</p></div><div className="mx-auto mt-7 max-w-xl rounded-xl bg-slate-50 p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Planned functionality</p><ul className="mt-3 space-y-2">{plannedItems.map(item => <li key={item} className="flex gap-2 text-sm text-slate-700"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"/>{item}</li>)}</ul></div></section></div>;
}
