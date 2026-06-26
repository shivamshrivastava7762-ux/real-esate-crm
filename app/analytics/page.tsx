export default function AnalyticsPage() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white p-8">
      <h1 className="text-4xl font-bold">Analytics</h1>
      <p className="text-slate-400 mt-2">
        Real estate performance insights.
      </p>

      <div className="grid md:grid-cols-4 gap-6 mt-8">
        <div className="bg-[#0b1628] p-6 rounded-2xl">
          <h3>Total Revenue</h3>
          <h2 className="text-3xl font-bold text-green-400">$845K</h2>
        </div>

        <div className="bg-[#0b1628] p-6 rounded-2xl">
          <h3>Total Deals</h3>
          <h2 className="text-3xl font-bold text-orange-400">18</h2>
        </div>

        <div className="bg-[#0b1628] p-6 rounded-2xl">
          <h3>Properties Sold</h3>
          <h2 className="text-3xl font-bold text-cyan-400">42</h2>
        </div>

        <div className="bg-[#0b1628] p-6 rounded-2xl">
          <h3>Active Clients</h3>
          <h2 className="text-3xl font-bold text-purple-400">86</h2>
        </div>
      </div>

      <div className="mt-8 bg-[#0b1628] rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6">Monthly Revenue</h2>

        {[
          ["Jan", 24000],
          ["Feb", 36000],
          ["Mar", 48000],
          ["Apr", 60000],
          ["May", 72000],
        ].map(([month, amount]) => (
          <div key={month} className="mb-4">
            <div className="flex justify-between mb-1">
              <span>{month}</span>
              <span>${amount}</span>
            </div>

            <div className="h-3 bg-slate-700 rounded">
              <div
                className="h-3 bg-orange-500 rounded"
                style={{ width: "80%" }}
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}