"use client";

const agents = [
  {
    name: "Amit Sharma",
    deals: 12,
    sales: "$1,250,000",
    commission: "$12,500",
  },
  {
    name: "Priya Singh",
    deals: 8,
    sales: "$820,000",
    commission: "$8,200",
  },
  {
    name: "Rahul Verma",
    deals: 15,
    sales: "$1,800,000",
    commission: "$18,000",
  },
];

export default function AgentsPage() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white p-8">
      <h1 className="text-4xl font-bold">Agents</h1>
      <p className="text-slate-400 mt-2">
        Manage property agents and sales performance.
      </p>

      <div className="mt-8 rounded-2xl bg-[#0b1628] p-6 border border-white/10">
        <h2 className="text-2xl font-bold mb-5">Agent Performance</h2>

        {agents.map((agent, index) => (
          <div
            key={index}
            className="grid md:grid-cols-4 gap-4 p-4 mb-3 rounded-xl bg-white/5"
          >
            <span>{agent.name}</span>
            <span>{agent.deals} Deals</span>
            <span>{agent.sales}</span>
            <span className="text-emerald-400">
              {agent.commission}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}