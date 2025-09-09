import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { book, cancel } from "./appointmentsSlice";
import Shell from "../../components/Shell";

const AppointmentsPage = () => {
  const dispatch = useDispatch();
  const appts = useSelector((s) => s.appointments);
  const user = useSelector((s) => s.auth.user);

  const [form, setForm] = useState({
    patientName: user?.name || "",
    date: "",
    time: "",
  });

  return (
    <Shell>
      <h2 className="text-xl font-bold mb-4">Appointments</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Book form */}
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Book Appointment</h3>
          <input
            className="w-full border rounded-lg px-3 py-2 mb-2"
            placeholder="Patient Name"
            value={form.patientName}
            onChange={(e) =>
              setForm({ ...form, patientName: e.target.value })
            }
          />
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
              if (!form.patientName || !form.date || !form.time) return;
              dispatch(book(form));
              setForm({ patientName: user?.name || "", date: "", time: "" });
            }}
          >
            Book
          </button>
        </div>

        {/* List */}
        <div className="border rounded-xl p-4">
          <h3 className="font-medium mb-3">Upcoming</h3>
          {appts.length === 0 && (
            <p className="text-gray-400">No appointments yet.</p>
          )}
          <ul className="space-y-2">
            {appts.map((a) => (
              <li
                key={a.id}
                className="flex justify-between items-center border p-2 rounded-lg"
              >
                <div>
                  <p className="font-medium">{a.patientName}</p>
                  <p className="text-xs text-gray-500">
                    {a.date} {a.time} — {a.status}
                  </p>
                </div>
                {a.status === "booked" && (
                  <button
                    className="text-sm bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => dispatch(cancel({ id: a.id }))}
                  >
                    Cancel
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
};

export default AppointmentsPage;
