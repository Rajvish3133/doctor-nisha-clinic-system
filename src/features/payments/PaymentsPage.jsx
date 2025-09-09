import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { record } from "./paymentsSlice";
import Shell from "../../components/Shell";

const PaymentsPage = () => {
  const dispatch = useDispatch();
  const appts = useSelector((s) => s.appointments.filter((a) => a.status === "booked"));
  const payments = useSelector((s) => s.payments);
  const [form, setForm] = useState({ appointmentId: "", amount: "500", mode: "online" });

  return (
    <Shell>
      <h2 className="text-xl font-bold mb-4">Payments</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Record Payment */}
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Make / Record Payment</h3>
          <select
            className="w-full border rounded-lg px-3 py-2 mb-2"
            value={form.appointmentId}
            onChange={(e) => setForm({ ...form, appointmentId: e.target.value })}
          >
            <option value="">Select Appointment</option>
            {appts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.patientName} — {a.date} {a.time}
              </option>
            ))}
          </select>
          <input
            className="w-full border rounded-lg px-3 py-2 mb-2"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <select
            className="w-full border rounded-lg px-3 py-2 mb-2"
            value={form.mode}
            onChange={(e) => setForm({ ...form, mode: e.target.value })}
          >
            <option value="online">Online</option>
            <option value="cash">Cash</option>
          </select>
          <button
            className="bg-purple-500 text-white px-3 py-2 rounded-lg"
            onClick={() => {
              if (!form.appointmentId) return;
              dispatch(record(form));
              setForm({ appointmentId: "", amount: "500", mode: "online" });
            }}
          >
            Confirm
          </button>
        </div>

        {/* List */}
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Transactions</h3>
          {payments.length === 0 && <p className="text-gray-400">No payments yet.</p>}
          <ul className="space-y-2">
            {payments.map((p) => (
              <li key={p.id} className="border p-2 rounded-lg flex justify-between">
                <div>
                  <p className="font-medium">₹{p.amount} — {p.mode}</p>
                  <p className="text-xs text-gray-500">Appt: {p.appointmentId}</p>
                </div>
                <span className="text-xs text-green-600">{p.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
};

export default PaymentsPage;
