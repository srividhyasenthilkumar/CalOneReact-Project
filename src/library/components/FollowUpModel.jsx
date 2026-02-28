import { useState } from "react";
import { useTheme } from "../ThemeContext";

/* ── tiny inline icons ── */
function X({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6L6 18M6 6l12 12" />
        </svg>
    );
}
function ChevD({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
        </svg>
    );
}
function CalIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    );
}
function ClockIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
        </svg>
    );
}
function ApptIcon({ size = 18 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    );
}

/* ── Reusable Select Field ── */
function SelectField({ label, placeholder, value, onChange, options = [], dark }) {
    return (
        <div className="mb-4">
            <label className={`block text-[12px] font-semibold mb-1.5 ${dark ? "text-gray-300" : "text-gray-700"}`}>
                {label}
            </label>
            <div className="relative">
                <select
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`w-full appearance-none rounded-lg border px-3 py-2.5 text-[13px] pr-8 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400
            ${dark
                            ? "bg-[#0d1f29] border-white/15 text-gray-200 focus:border-blue-500"
                            : "bg-white border-gray-200 text-gray-700 focus:border-blue-400"
                        }
            ${!value ? (dark ? "text-gray-500" : "text-gray-400") : ""}`}
                >
                    <option value="">{placeholder}</option>
                    {options.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                </select>
                <div className={`absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${dark ? "text-gray-500" : "text-gray-400"}`}>
                    <ChevD />
                </div>
            </div>
        </div>
    );
}

/* ── Date Field ── */
function DateField({ label, value, onChange, dark }) {
    return (
        <div className="mb-4">
            <label className={`block text-[12px] font-semibold mb-1.5 ${dark ? "text-gray-300" : "text-gray-700"}`}>
                {label}
            </label>
            <div className="relative">
                <input
                    type="date"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`w-full rounded-lg border px-3 py-2.5 text-[13px] pr-10 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400
            ${dark
                            ? "bg-[#0d1f29] border-white/15 text-gray-200 focus:border-blue-500"
                            : "bg-white border-gray-200 text-gray-700 focus:border-blue-400"
                        }`}
                />
                <div className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${dark ? "text-gray-500" : "text-gray-400"}`}>
                    <CalIcon />
                </div>
            </div>
        </div>
    );
}

/* ── Time Field ── */
function TimeField({ label, value, onChange, dark }) {
    return (
        <div className="mb-4">
            <label className={`block text-[12px] font-semibold mb-1.5 ${dark ? "text-gray-300" : "text-gray-700"}`}>
                {label}
            </label>
            <div className="relative">
                <input
                    type="time"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Select time"
                    className={`w-full rounded-lg border px-3 py-2.5 text-[13px] pr-10 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400
            ${dark
                            ? "bg-[#0d1f29] border-white/15 text-gray-200 focus:border-blue-500"
                            : "bg-white border-gray-200 text-gray-700 focus:border-blue-400"
                        }`}
                />
                <div className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${dark ? "text-gray-500" : "text-gray-400"}`}>
                    <ClockIcon />
                </div>
            </div>
        </div>
    );
}

/* ── Preview Panel ── */
function PreviewPanel({ form, dark }) {
    const panelBg = dark ? "bg-[#071318] border-white/10" : "bg-gray-50 border-gray-200";
    const label = dark ? "text-gray-400" : "text-gray-500";
    const value = dark ? "text-gray-200" : "text-gray-800";
    const cellBg = dark ? "bg-[#0d1f29] border-white/10" : "bg-white border-gray-100";
    const schedBg = dark ? "bg-blue-950/50 border-blue-800/40" : "bg-blue-50 border-blue-200";

    const assignedLabel = form.assignedTo
        ? { dr_smith: "Dr. Smith", dr_jones: "Dr. Jones", dr_patel: "Dr. Patel" }[form.assignedTo] || form.assignedTo
        : null;

    const initials = assignedLabel
        ? assignedLabel.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
        : "JS";

    return (
        <div className={`rounded-xl border p-4 ${panelBg} h-full`}>
            <p className={`text-[13px] font-bold mb-4 ${dark ? "text-gray-100" : "text-gray-800"}`}>
                Preview details
            </p>

            {/* Assigned to */}
            <div className="mb-4">
                <p className={`text-[11px] font-semibold mb-2 ${label}`}>Assigned to</p>
                <div className={`rounded-lg border p-3 flex items-center gap-2.5 ${cellBg}`}>
                    <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                        {initials}
                    </div>
                    <div>
                        <p className={`text-[12px] font-semibold ${value}`}>{assignedLabel || "-"}</p>
                        <p className={`text-[10px] ${label}`}>-</p>
                    </div>
                </div>
            </div>

            {/* Appointment Details */}
            <div className="mb-4">
                <p className={`text-[11px] font-semibold mb-2 ${label}`}>Appointment Details</p>
                <div className={`rounded-lg border p-3 ${cellBg}`}>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { h: "Date", v: form.slotDate || "-" },
                            { h: "Time", v: form.time || "-" },
                            {
                                h: "Occurrence", v: form.occurrence
                                    ? { once: "Once", weekly: "Weekly", monthly: "Monthly", daily: "Daily" }[form.occurrence]
                                    : "-"
                            },
                        ].map(({ h, v }) => (
                            <div key={h}>
                                <p className={`text-[10px] font-medium mb-0.5 ${label}`}>{h}</p>
                                <p className={`text-[11px] font-semibold truncate ${value}`}>{v}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Follow-up Instruction */}
            <div className="mb-4">
                <p className={`text-[11px] font-semibold mb-2 ${label}`}>Follow-up instruction</p>
                <div className={`rounded-lg border p-3 min-h-[48px] ${cellBg}`}>
                    <p className={`text-[11px] ${form.instruction ? value : label}`}>
                        {form.instruction || "-"}
                    </p>
                </div>
            </div>

            {/* Schedule */}
            <div>
                <p className={`text-[11px] font-semibold mb-2 ${label}`}>Schedule</p>
                <div className={`rounded-lg border p-3 min-h-[48px] ${schedBg}`}>
                    <p className={`text-[11px] ${form.slotDate ? "text-blue-600" : label}`}>
                        {form.slotDate
                            ? `${form.slotDate}${form.time ? " · " + form.time : ""}${form.duration ? " · " + form.duration + " min" : ""}`
                            : "-"}
                    </p>
                </div>
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════
   MAIN MODAL COMPONENT
   ══════════════════════════════════════════════ */
export default function FollowUpModal({ isOpen, onClose }) {
    const { dark } = useTheme();

    const [form, setForm] = useState({
        assignedTo: "",
        occurrence: "",
        slotDate: "",
        duration: "",
        time: "",
        instruction: "",
    });

    const set = (key) => (val) => setForm((p) => ({ ...p, [key]: val }));

    const handleSchedule = () => {
        if (!form.assignedTo || !form.slotDate || !form.time) {
            alert("Please fill in Assign to, Slot date, and Time.");
            return;
        }
        alert(`✅ Follow-up scheduled!\nDate: ${form.slotDate}\nTime: ${form.time}`);
        onClose();
    };

    const handleBack = () => {
        setForm({ assignedTo: "", occurrence: "", slotDate: "", duration: "", time: "", instruction: "" });
    };

    if (!isOpen) return null;

    /* theme tokens */
    const overlay = "fixed inset-0 z-50 flex items-center justify-center p-4";
    const modalBg = dark ? "bg-[#0d1f29] border-white/10" : "bg-white border-gray-200";
    const titleClr = dark ? "text-gray-100" : "text-gray-900";
    const closeBtn = dark ? "text-gray-500 hover:text-gray-200 hover:bg-white/10" : "text-gray-400 hover:text-gray-700 hover:bg-gray-100";
    const divider = dark ? "border-white/10" : "border-gray-100";

    return (
        <div className={overlay}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
                onClick={onClose}
            />

            {/* Modal Box */}
            <div
                className={`relative z-10 w-full max-w-[780px] max-h-[90vh] rounded-2xl border shadow-2xl flex flex-col transition-colors duration-300 ${modalBg}`}
                style={{ animation: "modalIn 0.2s ease-out" }}
            >
                {/* ── Header ── */}
                <div className={`flex items-center gap-3 px-6 py-4 border-b shrink-0 ${divider}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${dark ? "bg-blue-900/50 text-blue-400" : "bg-blue-50 text-blue-600"}`}>
                        <ApptIcon size={17} />
                    </div>
                    <h2 className={`text-[16px] font-bold ${titleClr}`}>Follow-up Appointment</h2>
                    <button
                        onClick={onClose}
                        className={`ml-auto w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${closeBtn}`}
                    >
                        <X size={15} />
                    </button>
                </div>

                {/* ── Body ── */}
                <div className="flex-1 overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">

                        {/* Left — Form */}
                        <div className={`px-6 py-5 border-r ${divider}`}>
                            <SelectField
                                label="Assign to"
                                placeholder="Select assigned to user"
                                value={form.assignedTo}
                                onChange={set("assignedTo")}
                                dark={dark}
                                options={[
                                    { value: "dr_smith", label: "Dr. Smith" },
                                    { value: "dr_jones", label: "Dr. Jones" },
                                    { value: "dr_patel", label: "Dr. Patel" },
                                ]}
                            />

                            <SelectField
                                label="Occurrence"
                                placeholder="Select occurrence frequency"
                                value={form.occurrence}
                                onChange={set("occurrence")}
                                dark={dark}
                                options={[
                                    { value: "once", label: "Once" },
                                    { value: "daily", label: "Daily" },
                                    { value: "weekly", label: "Weekly" },
                                    { value: "monthly", label: "Monthly" },
                                ]}
                            />

                            <DateField
                                label="Slot date"
                                value={form.slotDate}
                                onChange={set("slotDate")}
                                dark={dark}
                            />

                            <SelectField
                                label="Duration"
                                placeholder="Select duration"
                                value={form.duration}
                                onChange={set("duration")}
                                dark={dark}
                                options={[
                                    { value: "15", label: "15 minutes" },
                                    { value: "30", label: "30 minutes" },
                                    { value: "45", label: "45 minutes" },
                                    { value: "60", label: "60 minutes" },
                                ]}
                            />

                            <TimeField
                                label="Time"
                                value={form.time}
                                onChange={set("time")}
                                dark={dark}
                            />

                            {/* Follow-up instruction textarea */}
                            <div>
                                <label className={`block text-[12px] font-semibold mb-1.5 ${dark ? "text-gray-300" : "text-gray-700"}`}>
                                    Follow-up instruction
                                </label>
                                <textarea
                                    rows={4}
                                    value={form.instruction}
                                    onChange={(e) => set("instruction")(e.target.value)}
                                    placeholder="Enter instruction here..."
                                    className={`w-full rounded-lg border px-3 py-2.5 text-[13px] resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400
                    ${dark
                                            ? "bg-[#0d1f29] border-white/15 text-gray-200 placeholder-gray-600 focus:border-blue-500"
                                            : "bg-white border-gray-200 text-gray-700 placeholder-gray-400 focus:border-blue-400"
                                        }`}
                                />
                            </div>
                        </div>

                        {/* Right — Preview */}
                        <div className="px-6 py-5">
                            <PreviewPanel form={form} dark={dark} />
                        </div>
                    </div>
                </div>

                {/* ── Footer ── */}
                <div className={`flex items-center justify-end gap-3 px-6 py-4 border-t shrink-0 ${divider}`}>
                    <button
                        onClick={handleBack}
                        className={`px-8 py-2.5 rounded-xl text-[13px] font-semibold transition-colors
              ${dark
                                ? "text-gray-300 hover:text-white hover:bg-white/10 border border-white/15"
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200"
                            }`}
                    >
                        Back
                    </button>
                    <button
                        onClick={handleSchedule}
                        className="px-10 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-[13px] font-semibold transition-colors shadow-md shadow-blue-500/20"
                    >
                        Schedule
                    </button>
                </div>
            </div>

            <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.96) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);   }
        }
      `}</style>
        </div>
    );
}