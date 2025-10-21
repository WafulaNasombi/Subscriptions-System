// import "./subsTable.css";


export default function subsTable({ subs }) { // SubsTable component that takes in subs as a prop and displays them in a table
     return (
   <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Subscriptions Due & Amount</h2>
      <table className="min-w-full border border-gray-300 rounded-xl">
        <thead className="bg-gray-200">
          <tr className="border-b">
            <th className="text-left py-2 px-3">ID</th>
            <th className="text-left py-2 px-3">Name</th>
            <th className="text-left py-2 px-3">Amount (KES)</th>
            <th className="text-left py-2 px-3">Plan</th>
            <th className="text-left py-2 px-3">Due Date</th>
            <th className="text-left py-2 px-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {subs.map(s => (
            <tr key={s.id} className="border-b hover:bg-gray-50">
              <td className="py-2 px-3">{s.id}</td>
              <td className="py-2 px-3">{s.name}</td>
              <td className="py-2 px-3">{s.amount.toLocaleString()}</td>
              <td className="py-2 px-3">{s.plan}</td>
              <td className="py-2 px-3">{s.end_date}</td>
              <td className="py-2 px-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    s.status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {s.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}