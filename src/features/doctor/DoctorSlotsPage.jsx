import React, { useState } from "react";
import Shell from "../../components/Shell";

const DoctorSlotsPage = () => {
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({ date: "", time: "" });

  return (
    <Shell>
      <h2 className="text-xl font-bold mb-4">Doctor — Manage Slots</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Add slot */}
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Add Slot</h3>
          <input
            type="date"
            className="w-full border rounded-lg px-3 py-2 mb-2"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <input
            type="time"
            className="w-full border rounded-lg px-3 py-2 mb-2"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          />
          <button
            className="bg-blue-500 text-white px-3 py-2 rounded-lg"
            onClick={() => {
              if (!form.date || !form.time) return;
              setSlots([...slots, { id: Date.now(), ...form }]);
              setForm({ date: "", time: "" });
            }}
          >
            Add
          </button>
        </div>

        {/* List */}
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">My Slots</h3>
          {slots.length === 0 && <p className="text-gray-400">No slots yet.</p>}
          <ul className="space-y-2">
            {slots.map((s) => (
              <li
                key={s.id}
                className="flex justify-between items-center border p-2 rounded-lg"
              >
                <span>{s.date} {s.time}</span>
                <button
                  className="text-sm bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => setSlots(slots.filter((x) => x.id !== s.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
};

export default DoctorSlotsPage;
