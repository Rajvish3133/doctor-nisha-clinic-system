import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import Shell from "../../components/Shell";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const ReportsPage = () => {
  const appts = useSelector((s) => s.appointments);
  const payments = useSelector((s) => s.payments);

  const data = useMemo(() => {
    const byStatus = appts.reduce((acc, a) => {
      acc[a.status] = (acc[a.status] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(byStatus).map(([status, count]) => ({ status, count }));
  }, [appts]);

  const revenue = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);

  return (
    <Shell>
      <h2 className="text-xl font-bold mb-4">Admin — Reports</h2>
      <div className="grid gap-6">
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Appointments by Status</h3>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#60a5fa" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="border rounded-xl p-4 flex justify-between">
          <div>
            <h3 className="font-medium">Total Revenue</h3>
            <p className="text-2xl font-bold">₹{revenue}</p>
          </div>
          <span className="text-sm text-gray-500">{appts.length} appointments</span>
        </div>
      </div>
    </Shell>
  );
};

export default ReportsPage;
