"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Deal = {
  id: string;
  client_name: string;
  property_name: string;
  amount: string;
  status: string;
};

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    client_name: "",
    property_name: "",
    amount: "",
    status: "Open",
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  const [editForm, setEditForm] = useState({
    client_name: "",
    property_name: "",
    amount: "",
    status: "Open",
  });

  async function fetchDeals() {
    const { data, error } = await supabase
      .from("deals")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setDeals(data || []);
  }

  useEffect(() => {
    fetchDeals();
  }, []);

  async function addDeal(e: React.FormEvent) {
    e.preventDefault();

    const { error } = await supabase.from("deals").insert([form]);

    if (error) {
      setMessage(error.message);
      return;
    }

    setForm({
      client_name: "",
      property_name: "",
      amount: "",
      status: "Open",
    });

    setMessage("Deal added successfully");
    fetchDeals();
  }

  function startEdit(deal: Deal) {
    setEditingId(deal.id);
    setEditForm({
      client_name: deal.client_name,
      property_name: deal.property_name,
      amount: deal.amount,
      status: deal.status,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({
      client_name: "",
      property_name: "",
      amount: "",
      status: "Open",
    });
  }

  async function saveEdit(id: string) {
    const { error } = await supabase
      .from("deals")
      .update({
        client_name: editForm.client_name,
        property_name: editForm.property_name,
        amount: editForm.amount,
        status: editForm.status,
      })
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Deal updated successfully");
    cancelEdit();
    fetchDeals();
  }

  async function deleteDeal(id: string) {
    const { error } = await supabase.from("deals").delete().eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Deal deleted successfully");
    fetchDeals();
  }

  return (
    <main className="min-h-screen bg-[#07111f] p-8 text-white">
      <h1 className="text-4xl font-bold">Deals</h1>
      <p className="mt-3 text-slate-400">
        Track property deals, payments and deal status.
      </p>

      <form
        onSubmit={addDeal}
        className="mt-8 rounded-2xl border border-white/10 bg-[#0b1628] p-6"
      >
        <h2 className="mb-5 text-2xl font-bold">Add Deal</h2>

        <div className="grid gap-4 md:grid-cols-5">
          <input
            className="rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Client Name"
            value={form.client_name}
            onChange={(e) => setForm({ ...form, client_name: e.target.value })}
            required
          />

          <input
            className="rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Property Name"
            value={form.property_name}
            onChange={(e) =>
              setForm({ ...form, property_name: e.target.value })
            }
            required
          />

          <input
            className="rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />

          <select
            className="rounded-xl bg-white/10 p-3 outline-none"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option className="text-black">Open</option>
            <option className="text-black">Negotiation</option>
            <option className="text-black">Closed</option>
            <option className="text-black">Cancelled</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 p-3 font-bold text-black"
          >
            Add Deal
          </button>
        </div>
      </form>

      {message && <p className="mt-4 text-green-400">{message}</p>}

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1628] p-6">
        <h2 className="mb-5 text-2xl font-bold">Deal Pipeline</h2>

        <div className="space-y-4">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="grid gap-3 rounded-xl bg-white/5 p-4 md:grid-cols-6"
            >
              {editingId === deal.id ? (
                <>
                  <input
                    className="rounded-lg bg-white/10 p-2 outline-none"
                    value={editForm.client_name}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        client_name: e.target.value,
                      })
                    }
                  />

                  <input
                    className="rounded-lg bg-white/10 p-2 outline-none"
                    value={editForm.property_name}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        property_name: e.target.value,
                      })
                    }
                  />

                  <input
                    className="rounded-lg bg-white/10 p-2 outline-none"
                    value={editForm.amount}
                    onChange={(e) =>
                      setEditForm({ ...editForm, amount: e.target.value })
                    }
                  />

                  <select
                    className="rounded-lg bg-white/10 p-2 outline-none"
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm({ ...editForm, status: e.target.value })
                    }
                  >
                    <option className="text-black">Open</option>
                    <option className="text-black">Negotiation</option>
                    <option className="text-black">Closed</option>
                    <option className="text-black">Cancelled</option>
                  </select>

                  <button
                    onClick={() => saveEdit(deal.id)}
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
                  <span>{deal.client_name}</span>
                  <span>{deal.property_name}</span>
                  <span>{deal.amount}</span>
                  <span className="text-orange-400">{deal.status}</span>

                  <button
                    onClick={() => startEdit(deal)}
                    className="rounded-lg bg-blue-500 px-4 py-2 font-semibold"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteDeal(deal.id)}
                    className="rounded-lg bg-red-500 px-4 py-2 font-semibold"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))}

          {deals.length === 0 && (
            <p className="text-slate-400">No deals found.</p>
          )}
        </div>
      </div>
    </main>
  );
}