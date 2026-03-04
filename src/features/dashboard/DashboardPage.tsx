// src/features/dashboard/DashboardPage.tsx
export default function DashboardPage() {
    const summary = [
        { title: "Total Products", value: 12 },
        { title: "Total Raw Materials", value: 8 },
        { title: "Total Suppliers", value: 5 },
        { title: "Orders Today", value: 7 },
        { title: "Low Stock Items", value: 2 },
        { title: "Inventory Value", value: "$1,250" },

    ];

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {summary.map((item) => (
                    <div
                        key={item.title}
                        className="p-4 border rounded shadow flex flex-col items-center justify-center"
                    >
                        <span className="text-gray-500">{item.title}</span>
                        <span className="text-xl font-semibold">{item.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}