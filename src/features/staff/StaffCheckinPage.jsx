import React, { useState } from "react";
import Shell from "../../components/Shell";

const StaffCheckinPage = () => {
  const [form, setForm] = useState({ name: "", age: "", phone: "" });
  const [list, setList] = useState([]);

  return (
    <Shell>
      <h2 className="text-xl font-bold mb-4">Staff — Patient Registration</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Register Patient</h3>
          <input
            className="w-full border rounded-lg px-3 py-2 mb-2"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="w-full border rounded-lg px-3 py-2 mb-2"
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          <input
            className="w-full border rounded-lg px-3 py-2 mb-2"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <button
            className="bg-blue-500 text-white px-3 py-2 rounded-lg"
            onClick={() => {
              if (!form.name) return;
              setList([...list, { id: Date.now(), ...form }]);
              setForm({ name: "", age: "", phone: "" });
            }}
          >
            Add
          </button>
        </div>

        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Today's Registrations</h3>
          {list.length === 0 && <p className="text-gray-400">No registrations yet.</p>}
          <ul className="space-y-2">
            {list.map((p) => (
              <li key={p.id} className="border p-2 rounded-lg">
                <p className="font-medium">{p.name} ({p.age})</p>
                <p className="text-xs text-gray-500">{p.phone}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
};

export default StaffCheckinPage;
