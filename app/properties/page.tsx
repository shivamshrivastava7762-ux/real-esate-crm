"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Property = {
  id: string;
  name: string;
  location: string;
  price: string;
  status: string;
};

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    location: "",
    price: "",
    status: "Available",
  });

  const filteredProperties = properties.filter((property) =>
    `${property.name} ${property.location} ${property.price} ${property.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  async function fetchProperties() {
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setProperties(data || []);
  }

  useEffect(() => {
    fetchProperties();
  }, []);

  async function addProperty(e: React.FormEvent) {
    e.preventDefault();

    const { error } = await supabase.from("properties").insert([
      {
        name,
        location,
        price,
        status: "Available",
      },
    ]);

    if (error) {
      setMessage(error.message);
      return;
    }

    setName("");
    setLocation("");
    setPrice("");
    setMessage("Property added successfully");
    fetchProperties();
  }

  function startEdit(property: Property) {
    setEditingId(property.id);
    setEditForm({
      name: property.name,
      location: property.location,
      price: property.price,
      status: property.status,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({
      name: "",
      location: "",
      price: "",
      status: "Available",
    });
  }

  async function saveEdit(id: string) {
    const { error } = await supabase
      .from("properties")
      .update(editForm)
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Property updated successfully");
    cancelEdit();
    fetchProperties();
  }

  async function deleteProperty(id: string) {
    const ok = confirm("Delete this property?");
    if (!ok) return;

    const { error } = await supabase.from("properties").delete().eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Property deleted successfully");
    fetchProperties();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-2">Properties</h1>
      <p className="text-slate-400 mb-8">Manage Aastha Property listings.</p>

      <form
        onSubmit={addProperty}
        className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Property Name"
          className="p-3 rounded-lg bg-slate-800 border border-slate-700"
          required
        />

        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="p-3 rounded-lg bg-slate-800 border border-slate-700"
          required
        />

        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          className="p-3 rounded-lg bg-slate-800 border border-slate-700"
          required
        />

        <button className="bg-orange-500 rounded-lg font-semibold">
          Add Property
        </button>
      </form>

      {message && <p className="mb-4 text-green-400">{message}</p>}

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-bold">Property List</h2>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search property..."
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 outline-none md:w-80"
          />
        </div>

        <div className="space-y-3">
          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="grid grid-cols-1 md:grid-cols-7 gap-4 bg-slate-800 p-4 rounded-lg items-center"
            >
              {editingId === property.id ? (
                <>
                  <input
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="p-2 rounded-lg bg-slate-700 border border-slate-600"
                  />

                  <input
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm({ ...editForm, location: e.target.value })
                    }
                    className="p-2 rounded-lg bg-slate-700 border border-slate-600"
                  />

                  <input
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm({ ...editForm, price: e.target.value })
                    }
                    className="p-2 rounded-lg bg-slate-700 border border-slate-600"
                  />

                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm({ ...editForm, status: e.target.value })
                    }
                    className="p-2 rounded-lg bg-slate-700 border border-slate-600"
                  >
                    <option>Available</option>
                    <option>Sold</option>
                    <option>Pending</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => saveEdit(property.id)}
                    className="bg-green-500 rounded-lg py-2 font-semibold"
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="bg-gray-500 rounded-lg py-2 font-semibold"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <p>{property.name}</p>
                  <p>{property.location}</p>
                  <p>{property.price}</p>
                  <p className="text-green-400">{property.status}</p>

                  <button
                    type="button"
                    onClick={() => startEdit(property)}
                    className="bg-blue-500 rounded-lg py-2 font-semibold"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteProperty(property.id)}
                    className="bg-red-500 rounded-lg py-2 font-semibold"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))}

          {filteredProperties.length === 0 && (
            <p className="text-slate-400">No properties found.</p>
          )}
        </div>
      </div>
    </main>
  );
}