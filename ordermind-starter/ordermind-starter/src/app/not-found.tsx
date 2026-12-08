import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center p-8"><div className="text-center"><p className="text-sm font-semibold text-blue-700">404 · NOT FOUND</p><h1 className="mt-3 text-3xl font-bold text-slate-900">This page does not exist.</h1><Link className="mt-5 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white" href="/dashboard">Return to dashboard</Link></div></main>;
}
