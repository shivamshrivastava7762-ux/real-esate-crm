"use client";

import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function SettingsPage() {
  const router = useRouter();

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-[#07111f] p-8 text-white">
      <h1 className="text-4xl font-bold">Settings</h1>
      <p className="mt-3 text-slate-400">Manage CRM preferences and account settings.</p>

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1628] p-6">
        <h2 className="mb-5 text-2xl font-bold">Profile Information</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <input className="rounded-xl bg-white/10 p-3 outline-none" placeholder="Business Name" defaultValue="Aastha Property" />
          <input className="rounded-xl bg-white/10 p-3 outline-none" placeholder="Admin Name" defaultValue="Admin User" />
          <input className="rounded-xl bg-white/10 p-3 outline-none" placeholder="Email" defaultValue="admin@aasthacrm.com" />
          <input className="rounded-xl bg-white/10 p-3 outline-none" placeholder="Phone" defaultValue="+91 9876543210" />
        </div>

        <button className="mt-5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 font-bold text-black">
          Save Settings
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1628] p-6">
        <h2 className="mb-5 text-2xl font-bold">CRM Preferences</h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-white/5 p-4">
            <span>Email Notifications</span>
            <span className="text-green-400">Enabled</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white/5 p-4">
            <span>Theme</span>
            <span className="text-blue-400">Dark Mode</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white/5 p-4">
            <span>CRM Status</span>
            <span className="text-orange-400">Active</span>
          </div>
        </div>
      </div>

      <button
        onClick={logout}
        className="mt-8 rounded-xl bg-red-500 px-6 py-3 font-bold text-white"
      >
        Logout
      </button>
    </main>
  );
}