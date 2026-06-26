const stats = [
  { title: "Total Properties", value: "128", change: "+12 this month" },
  { title: "Active Leads", value: "42", change: "+8 new leads" },
  { title: "Closed Deals", value: "18", change: "$84.5K revenue" },
  { title: "Agents", value: "9", change: "6 active today" },
];

const properties = [
  {
    name: "Luxury Villa, South Delhi",
    type: "Villa",
    price: "$450,000",
    status: "Available",
    agent: "Amit Sharma",
  },
  {
    name: "Premium Apartment, Noida",
    type: "Apartment",
    price: "$180,000",
    status: "Visit Scheduled",
    agent: "Priya Singh",
  },
  {
    name: "Commercial Office, Gurgaon",
    type: "Office",
    price: "$320,000",
    status: "Negotiation",
    agent: "Rahul Verma",
  },
];

const leads = [
  { name: "Rohit Buyer", source: "Facebook Ads", stage: "New Lead" },
  { name: "Neha Investor", source: "Website Form", stage: "Contacted" },
  { name: "Karan Tenant", source: "Instagram", stage: "Visit Scheduled" },
  { name: "Ayesha Khan", source: "Referral", stage: "Closed" },
];

const activities = [
  "New property added in South Delhi",
  "Lead converted into site visit",
  "Commission payment updated",
  "Agent meeting scheduled",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <div className="flex">
        <aside className="hidden min-h-screen w-72 border-r border-white/10 bg-[#0b1628] p-6 lg:block">
          <div className="mb-10">
            <div className="text-2xl font-bold">Aastha Property</div>
            <p className="mt-1 text-sm text-slate-400">Real Estate CRM SaaS</p>
          </div>

          <nav className="space-y-2 text-sm">
            {[
              "Dashboard",
              "Properties",
              "Leads",
              "Clients",
              "Agents",
              "Deals",
              "Analytics",
              "Settings",
            ].map((item, index) => (
              <div
                key={item}
                className={`rounded-xl px-4 py-3 ${
                  index === 0
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-black font-semibold"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
        </aside>

        <section className="flex-1 p-5 lg:p-8">
          <header className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-medium text-amber-400">
                Premium Full Stack SaaS Dashboard
              </p>
              <h1 className="mt-2 text-3xl font-bold lg:text-5xl">
                Aastha Property CRM
              </h1>
              <p className="mt-3 max-w-2xl text-slate-400">
                Manage properties, leads, clients, agents, deals and revenue from
                one modern real estate CRM platform.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <p className="text-sm text-slate-400">Admin</p>
              <p className="font-semibold">Shivam | Aastha Property</p>
            </div>
          </header>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#0b1628] p-6 shadow-xl"
              >
                <p className="text-sm text-slate-400">{item.title}</p>
                <h2 className="mt-3 text-3xl font-bold">{item.value}</h2>
                <p className="mt-2 text-sm text-emerald-400">{item.change}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <section className="rounded-2xl border border-white/10 bg-[#0b1628] p-6 xl:col-span-2">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold">Property Management</h2>
                <button className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-black">
                  Add Property
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="text-slate-400">
                    <tr className="border-b border-white/10">
                      <th className="py-3">Property</th>
                      <th>Type</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Agent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {properties.map((property) => (
                      <tr key={property.name} className="border-b border-white/10">
                        <td className="py-4 font-medium">{property.name}</td>
                        <td className="text-slate-300">{property.type}</td>
                        <td className="font-semibold">{property.price}</td>
                        <td>
                          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">
                            {property.status}
                          </span>
                        </td>
                        <td className="text-slate-300">{property.agent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#0b1628] p-6">
              <h2 className="mb-5 text-xl font-bold">Revenue Analytics</h2>
              <div className="space-y-4">
                {["Jan", "Feb", "Mar", "Apr", "May"].map((month, index) => (
                  <div key={month}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-400">{month}</span>
                      <span>${(index + 2) * 12000}</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10">
                      <div
                        className="h-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
                        style={{ width: `${45 + index * 10}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <section className="rounded-2xl border border-white/10 bg-[#0b1628] p-6">
              <h2 className="mb-5 text-xl font-bold">Lead Pipeline</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {leads.map((lead) => (
                  <div
                    key={lead.name}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <p className="font-semibold">{lead.name}</p>
                    <p className="mt-1 text-sm text-slate-400">{lead.source}</p>
                    <p className="mt-4 rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-300">
                      {lead.stage}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#0b1628] p-6">
              <h2 className="mb-5 text-xl font-bold">Recent Activities</h2>
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div
                    key={activity}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300"
                  >
                    {activity}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}