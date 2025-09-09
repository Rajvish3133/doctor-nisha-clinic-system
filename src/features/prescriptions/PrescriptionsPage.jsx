import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add } from "./prescriptionsSlice";
import Shell from "../../components/Shell";

const PrescriptionsPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.prescriptions);
  const [form, setForm] = useState({ patientName: "", medicines: "", advice: "" });

  return (
    <Shell>
      <h2 className="text-xl font-bold mb-4">Prescriptions</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Write prescription */}
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Write Prescription</h3>
          <input
            className="w-full border rounded-lg px-3 py-2 mb-2"
            placeholder="Patient Name"
            value={form.patientName}
            onChange={(e) => setForm({ ...form, patientName: e.target.value })}
          />
          <textarea
            className="w-full border rounded-lg px-3 py-2 mb-2"
            rows={2}
            placeholder="Medicines"
            value={form.medicines}
            onChange={(e) => setForm({ ...form, medicines: e.target.value })}
          />
          <textarea
            className="w-full border rounded-lg px-3 py-2 mb-2"
            rows={2}
            placeholder="Advice"
            value={form.advice}
            onChange={(e) => setForm({ ...form, advice: e.target.value })}
          />
          <button
            className="bg-green-500 text-white px-3 py-2 rounded-lg"
            onClick={() => {
              if (!form.patientName || !form.medicines) return;
              dispatch(add(form));
              setForm({ patientName: "", medicines: "", advice: "" });
            }}
          >
            Save
          </button>
        </div>

        {/* History */}
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">History</h3>
          {items.length === 0 && <p className="text-gray-400">No prescriptions yet.</p>}
          <ul className="space-y-2">
            {items.map((p) => (
              <li key={p.id} className="border p-2 rounded-lg">
                <p className="font-medium">{p.patientName}</p>
                <p className="text-sm text-gray-600">Medicines: {p.medicines}</p>
                {p.advice && <p className="text-sm text-gray-500">Advice: {p.advice}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
};

export default PrescriptionsPage;
