import { Activity, AlertTriangle, Boxes, IndianRupee, PackageCheck, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeading } from "@/components/ui/page-heading";

const orders = [
  { id: "ORD-1042", customer: "Northstar Apparel", product: "Cotton crew-neck shirts", due: "12 Dec 2026", status: "At risk", tone: "risk", progress: 62 },
  { id: "ORD-1043", customer: "Urban Loom Co.", product: "Oversized cotton tees", due: "15 Dec 2026", status: "On track", tone: "good", progress: 78 },
  { id: "ORD-1044", customer: "Meridian Retail", product: "Polo shirts", due: "18 Dec 2026", status: "Review needed", tone: "review", progress: 34 },
];

export default function DashboardPage() {
  return <div className="space-y-7">
    <PageHeading eyebrow="MONDAY, 7 DECEMBER 2026" title="Operations overview" description="See order health, supplier exposure and the decisions that need attention." />
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"><AlertTriangle size={17}/><span><strong>Demo workspace:</strong> displayed values are illustrative sample data, not live company records.</span></div>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Active orders" value="24" note="Across 8 customers" icon={PackageCheck} accent="blue"/>
      <StatCard label="Orders at risk" value="3" note="Require review" icon={AlertTriangle} accent="amber"/>
      <StatCard label="Material batches" value="16" note="2 with open issues" icon={Boxes} accent="teal"/>
      <StatCard label="Projected order profit" value="₹8.42L" note="Illustrative estimate" icon={IndianRupee} accent="violet"/>
    </section>
    <section className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between"><div><h2 className="font-semibold text-slate-900">Order health</h2><p className="mt-1 text-xs text-slate-500">Selected orders in the demo workspace</p></div><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Sample data</span></div>
        <div className="space-y-5">{orders.map((order) => <div key={order.id} className="space-y-2"><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-semibold text-slate-800">{order.id} <span className="font-normal text-slate-500">· {order.customer}</span></p><p className="mt-1 text-xs text-slate-500">{order.product} · Due {order.due}</p></div><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${order.tone === "risk" ? "bg-rose-50 text-rose-700" : order.tone === "review" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{order.status}</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: `${order.progress}%` }}/></div></div>)}</div>
      </div>
      <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm"><div className="flex items-center gap-2 text-blue-200"><Activity size={18}/><span className="text-xs font-semibold uppercase tracking-wider">Decision intelligence</span></div><h2 className="mt-4 text-xl font-semibold">One supplier event can affect several orders.</h2><p className="mt-2 text-sm leading-6 text-slate-300">Trace the shared material dependency, calculate downstream impact and compare recovery actions before confirming a decision.</p><div className="mt-6 flex items-center gap-2 text-sm font-semibold text-emerald-300"><TrendingUp size={17}/> Evidence-led recovery workflow</div><div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3"><p className="text-xs text-slate-400">Product principle</p><p className="mt-1 text-sm font-medium">AI explains. Business rules calculate. People approve.</p></div></div>
    </section>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-semibold text-slate-900">Order impact workflow</h2><p className="mt-1 text-xs text-slate-500">The core ORDERMIND process</p></div><span className="text-xs text-slate-400">Architecture preview</span></div><img src="/diagrams/order-impact-flow.svg" alt="Supplier event flows through batch dependency, order impact and recovery options to a decision" className="w-full"/></section>
  </div>;
}
