const orders = [
  {
    id: "#AMZ-20451",
    date: "Feb 15, 2026",
    status: "Delivered",
    total: "$129.00",
    timeline: [
      "Order placed",
      "Packed",
      "Shipped",
      "Out for delivery",
      "Delivered",
    ],
  },
  {
    id: "#AMZ-20410",
    date: "Jan 30, 2026",
    status: "In transit",
    total: "$84.00",
    timeline: ["Order placed", "Packed", "Shipped", "In transit"],
  },
];

export default function OrdersPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Orders
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">Your orders</h1>
      </div>

      <section className="grid gap-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {order.id}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  {order.date}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Status
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {order.status}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Total
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {order.total}
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-xs text-slate-500 sm:grid-cols-5">
              {order.timeline.map((step, index) => (
                <div
                  key={step}
                  className={`rounded-full border px-3 py-2 text-center ${
                    index === order.timeline.length - 1
                      ? "border-emerald-200 bg-emerald-100 text-emerald-700"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
