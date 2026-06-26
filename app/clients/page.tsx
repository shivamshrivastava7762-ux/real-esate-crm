"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  property: string;
};

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
  });

  async function fetchClients() {
    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setClients(data || []);
  }

  useEffect(() => {
    fetchClients();
  }, []);

  async function addClient(e: React.FormEvent) {
    e.preventDefault();

    const { error } = await supabase.from("clients").insert([form]);

    if (error) {
      setMessage(error.message);
      return;
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      property: "",
    });

    setMessage("Client added successfully");
    fetchClients();
  }

  function startEdit(client: Client) {
    setEditingId(client.id);
    setEditForm({
      name: client.name,
      email: client.email,
      phone: client.phone,
      property: client.property,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({
      name: "",
      email: "",
      phone: "",
      property: "",
    });
  }

  async function saveEdit(id: string) {
    const { error } = await supabase
      .from("clients")
      .update({
        name: editForm.name,
        email: editForm.email,
        phone: editForm.phone,
        property: editForm.property,
      })
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Client updated successfully");
    cancelEdit();
    fetchClients();
  }

  async function deleteClient(id: string) {
    const { error } = await supabase.from("clients").delete().eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Client deleted successfully");
    fetchClients();
  }

  return (
    <main className="min-h-screen bg-[#07111f] p-8 text-white">
      <h1 className="text-4xl font-bold">Clients</h1>
      <p className="mt-3 text-slate-400">
        Manage buyers, investors and property clients.
      </p>

      <form
        onSubmit={addClient}
        className="mt-8 rounded-2xl border border-white/10 bg-[#0b1628] p-6"
      >
        <h2 className="mb-5 text-2xl font-bold">Add Client</h2>

        <div className="grid gap-4 md:grid-cols-5">
          <input
            className="rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Client Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            className="rounded-xl bg-white/10 p-3 outline-none"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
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
            placeholder="Property Purchased"
            value={form.property}
            onChange={(e) => setForm({ ...form, property: e.target.value })}
            required
          />

          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 p-3 font-bold text-black"
          >
            Add Client
          </button>
        </div>
      </form>

      {message && <p className="mt-4 text-green-400">{message}</p>}

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1628] p-6">
        <h2 className="mb-5 text-2xl font-bold">Client List</h2>

        <div className="space-y-4">
          {clients.map((client) => (
            <div
              key={client.id}
              className="grid gap-3 rounded-xl bg-white/5 p-4 md:grid-cols-6"
            >
              {editingId === client.id ? (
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
                    value={editForm.email}
                    onChange={(e) =>
                      setEditForm({ ...editForm, email: e.target.value })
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
                    value={editForm.property}
                    onChange={(e) =>
                      setEditForm({ ...editForm, property: e.target.value })
                    }
                  />

                  <button
                    onClick={() => saveEdit(client.id)}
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
                  <span>{client.name}</span>
                  <span>{client.email}</span>
                  <span>{client.phone}</span>
                  <span className="text-emerald-400">{client.property}</span>

                  <button
                    onClick={() => startEdit(client)}
                    className="rounded-lg bg-blue-500 px-4 py-2 font-semibold"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteClient(client.id)}
                    className="rounded-lg bg-red-500 px-4 py-2 font-semibold"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))}

          {clients.length === 0 && (
            <p className="text-slate-400">No clients found.</p>
          )}
        </div>
      </div>
    </main>
  );
}