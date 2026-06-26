"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function DashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({
    properties: 0,
    leads: 0,
    clients: 0,
    closedDeals: 0,
  });

  useEffect(() => {
    async function loadDashboard() {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) {
        router.push("/login");
        return;
      }

      const { count: propertiesCount } = await supabase
        .from("properties")
        .select("*", { count: "exact", head: true });

      const { count: leadsCount } = await supabase
        .from("leads")
        .select("*", { count: "exact", head: true });

      const { count: clientsCount } = await supabase
        .from("clients")
        .select("*", { count: "exact", head: true });

      const { count: closedDealsCount } = await supabase
        .from("deals")
        .select("*", { count: "exact", head: true })
        .eq("status", "Closed");

      setCounts({
        properties: propertiesCount || 0,
        leads: leadsCount || 0,
        clients: clientsCount || 0,
        closedDeals: closedDealsCount || 0,
      });

      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading dashboard...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex">
      <aside className="w-64 bg-slate-900 border-r border-slate-700 p-6">
        <h1 className="text-2xl font-bold mb-8">Aastha CRM</h1>

        <nav className="space-y-3">
          <a href="/dashboard" className="block bg-orange-500 rounded-lg px-4 py-3 font-semibold">Dashboard</a>
          <a href="/properties" className="block hover:bg-slate-800 rounded-lg px-4 py-3">Properties</a>
          <a href="/leads" className="block hover:bg-slate-800 rounded-lg px-4 py-3">Leads</a>
          <a href="/clients" className="block hover:bg-slate-800 rounded-lg px-4 py-3">Clients</a>
          <a href="/deals" className="block hover:bg-slate-800 rounded-lg px-4 py-3">Deals</a>
          <a href="/settings" className="block hover:bg-slate-800 rounded-lg px-4 py-3">Settings</a>
        </nav>

        <button
          onClick={logout}
          className="mt-10 w-full bg-red-500 hover:bg-red-600 rounded-lg py-3 font-semibold"
        >
          Logout
        </button>
      </aside>

      <section className="flex-1 p-8">
        <h2 className="text-4xl font-bold mb-2">Aastha Property Dashboard</h2>
        <p className="text-slate-400 mb-8">Welcome to your CRM dashboard.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-400">Total Properties</p>
            <h3 className="text-3xl font-bold text-cyan-400">{counts.properties}</h3>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-400">Active Leads</p>
            <h3 className="text-3xl font-bold text-green-400">{counts.leads}</h3>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-400">Clients</p>
            <h3 className="text-3xl font-bold text-purple-400">{counts.clients}</h3>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-400">Deals Closed</p>
            <h3 className="text-3xl font-bold text-orange-400">{counts.closedDeals}</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
            <h3 className="text-2xl font-bold mb-4">Quick Actions</h3>

            <div className="grid grid-cols-2 gap-4">
              <a href="/properties" className="bg-cyan-600 hover:bg-cyan-700 rounded-lg p-4 text-center font-semibold">
                + Add Property
              </a>

              <a href="/leads" className="bg-green-600 hover:bg-green-700 rounded-lg p-4 text-center font-semibold">
                + Add Lead
              </a>

              <a href="/clients" className="bg-purple-600 hover:bg-purple-700 rounded-lg p-4 text-center font-semibold">
                + Add Client
              </a>

              <a href="/deals" className="bg-orange-500 hover:bg-orange-600 rounded-lg p-4 text-center font-semibold">
                + Add Deal
              </a>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
            <h3 className="text-2xl font-bold mb-4">Recent Activity</h3>

            <div className="space-y-4">
              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span>🏠 Properties</span>
                <span>{counts.properties}</span>
              </div>

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span>📞 Leads</span>
                <span>{counts.leads}</span>
              </div>

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span>👤 Clients</span>
                <span>{counts.clients}</span>
              </div>

              <div className="flex justify-between">
                <span>💰 Closed Deals</span>
                <span>{counts.closedDeals}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}