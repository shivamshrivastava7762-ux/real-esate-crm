"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Lead = {
  id: string;
  name: string;
  phone: string;
  budget: string;
  status: string;
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    budget: "",
    status: "New Lead",
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  const [editForm, setEditForm] = useState({
    name: "",
    phone: "",
    budget: "",
    status: "New Lead",
  });

  async function fetchLeads() {
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setLeads(data || []);
  }

  useEffect(() => {
    fetchLeads();
  }, []);

  async function addLead(e: React.FormEvent) {
    e.preventDefault();

    const { error } = await supabase.from("leads").insert([form]);

    if (error) {
      setMessage(error.message);
      return;
    }

    setForm({
      name: "",
      phone: "",
      budget: "",
      status: "New Lead",
    });

    setMessage("Lead added successfully");
    fetchLeads();
  }

  function startEdit(lead: Lead) {
    setEditingId(lead.id);
    setEditForm({
      name: lead.name,
      phone: lead.phone,
      budget: lead.budget,
      status: lead.status,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({
      name: "",
      phone: "",
      budget: "",
      status: "New Lead",
    });
  }

  async function saveEdit(id: string) {
    const { error } = await supabase
      .from("leads")
      .update({
        name: editForm.name,
        phone: editForm.phone,
        budget: editForm.budget,
        status: editForm.status,
      })
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Lead updated successfully");
    cancelEdit();
    fetchLeads();
  }

  async function deleteLead(id: string) {
    const { error } = await supabase.from("leads").delete().eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Lead deleted successfully");
    fetchLeads();
  }

  return (
    <main className="min-h-screen bg-[#07111f] p-8 text-white">
      <h1 className="text-4xl font-bold">Leads</h1>
      <p className="mt-3 text-slate-400">Manage buyer and investor leads.</p>

      <form
        onSubmit={addLead}
        className="mt-8 rounded-2xl border border-white/10 bg-[#0b1628] p-6"
      >
        <h2 className="mb-5 text-2xl font-bold">Add Lead</h2>

        <div className="grid gap-4 md:grid-cols-5">
          <input
            className="rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Lead Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            className="rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />

          <input
            className="rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            required
          />

          <select
            className="rounded-xl bg-white/10 p-3 outline-none"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option className="text-black">New Lead</option>
            <option className="text-black">Contacted</option>
            <option className="text-black">Interested</option>
            <option className="text-black">Closed</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 p-3 font-bold text-black"
          >
            Add Lead
          </button>
        </div>
      </form>

      {message && <p className="mt-4 text-green-400">{message}</p>}

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1628] p-6">
        <h2 className="mb-5 text-2xl font-bold">Lead Pipeline</h2>

        <div className="space-y-4">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="grid gap-3 rounded-xl bg-white/5 p-4 md:grid-cols-6"
            >
              {editingId === lead.id ? (
                <>
                  <input
                    className="rounded-lg bg-white/10 p-2 outline-none"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                  />

                  <input
                    className="rounded-lg bg-white/10 p-2 outline-none"
                    value={editForm.phone}
                    onChange={(e) =>
                      setEditForm({ ...editForm, phone: e.target.value })
                    }
                  />

                  <input
                    className="rounded-lg bg-white/10 p-2 outline-none"
                    value={editForm.budget}
                    onChange={(e) =>
                      setEditForm({ ...editForm, budget: e.target.value })
                    }
                  />

                  <select
                    className="rounded-lg bg-white/10 p-2 outline-none"
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm({ ...editForm, status: e.target.value })
                    }
                  >
                    <option className="text-black">New Lead</option>
                    <option className="text-black">Contacted</option>
                    <option className="text-black">Interested</option>
                    <option className="text-black">Closed</option>
                  </select>

                  <button
                    onClick={() => saveEdit(lead.id)}
                    className="rounded-lg bg-green-500 px-4 py-2 font-semibold"
                  >
                    Save
                  </button>

                  <button
                    onClick={cancelEdit}
                    className="rounded-lg bg-gray-500 px-4 py-2 font-semibold"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span>{lead.name}</span>
                  <span>{lead.phone}</span>
                  <span>{lead.budget}</span>
                  <span className="text-yellow-400">{lead.status}</span>

                  <button
                    onClick={() => startEdit(lead)}
                    className="rounded-lg bg-blue-500 px-4 py-2 font-semibold"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteLead(lead.id)}
                    className="rounded-lg bg-red-500 px-4 py-2 font-semibold"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))}

          {leads.length === 0 && (
            <p className="text-slate-400">No leads found.</p>
          )}
        </div>
      </div>
    </main>
  );
}