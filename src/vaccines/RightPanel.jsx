import { useState } from "react";
import { Ico, IC } from "../icons";
import { useTheme } from "../library/ThemeContext";
import FollowUpModal from "../library/components/FollowUpModel";

export default function RightPanel() {
  const { dark } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const card = dark
    ? "bg-[#0d1f29] border-white/10"
    : "bg-white border-gray-100";
  const hdrBdr = dark ? "border-white/10" : "border-gray-100";
  const title = dark ? "text-gray-100" : "text-gray-800";
  const sub = dark ? "text-gray-500" : "text-gray-500";
  const meta = dark ? "text-gray-600" : "text-gray-500";
  const apptBdr = dark ? "border-cyan-400" : "border-[#0e2d3c]";
  const apptTtl = dark ? "text-gray-100" : "text-gray-800";

  const aiCard = dark
    ? "bg-cyan-950/40 border-cyan-800/50"
    : "bg-cyan-50 border-cyan-200";
  const aiBdr = dark ? "border-cyan-800/50" : "border-cyan-200";
  const aiTitle = dark ? "text-gray-100" : "text-gray-800";
  const aiBody = dark ? "text-gray-400" : "text-gray-600";

  return (
    <div className="flex flex-col gap-3">
      {/* Open RX Pad */}
      <button
        className={`w-full text-white rounded-xl px-4 py-3 flex items-center justify-between font-semibold text-[13px] transition-colors
        ${dark ? "bg-[#0a2435] hover:bg-[#0e2d3c] border border-cyan-900/50" : "bg-[#0e2d3c] hover:bg-[#183d4e]"}`}
      >
        Open RX Pad
        <Ico path={IC.external} size={15} cls="text-white" />
      </button>

      {/* Appointments */}
      <div
        className={`border rounded-xl shadow-sm overflow-hidden transition-colors duration-300 ${card}`}
      >
        <div
          className={`flex items-center justify-between px-4 py-2.5 border-b ${hdrBdr}`}
        >
          <span className={`text-[13px] font-semibold ${title}`}>
            Appointments
          </span>
          <Ico
            path={IC.chevD}
            size={14}
            cls={dark ? "text-gray-600" : "text-gray-400"}
          />
        </div>
        <div className="p-4">
          <p
            className={`text-[10px] font-semibold uppercase tracking-wider mb-3 ${sub}`}
          >
            Upcoming
          </p>
          <div className={`border-l-[3px] pl-3 ${apptBdr}`}>
            <p className={`text-[13px] font-semibold mb-1.5 ${apptTtl}`}>
              Follow-up
            </p>
            <div
              className={`flex items-center gap-1.5 text-[11px] mb-0.5 ${meta}`}
            >
              <Ico path={IC.calIcon} size={11} />
              Monday, Nov 18, 2025
            </div>
            <div className={`flex items-center gap-1.5 text-[11px] ${meta}`}>
              <Ico path={IC.clock} size={11} />
              9:00 AM – 9:30 AM
            </div>
          </div>
        </div>
      </div>

      {/* AI Summary */}
      <div
        className={`border rounded-xl overflow-hidden transition-colors duration-300 ${aiCard}`}
      >
        <div
          className={`flex items-center gap-2 px-4 py-2.5 border-b ${aiBdr}`}
        >
          <div className="w-5 h-5 rounded-full bg-cyan-500 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 20 20" fill="white" width="11" height="11">
              <path d="M10 2L2 7l8 4 8-4-8-5zM2 13l8 4 8-4M2 10l8 4 8-4" />
            </svg>
          </div>
          <span className={`text-[12px] font-semibold ${aiTitle}`}>
            AI Summary
          </span>
          <button
            onClick={() => setIsModalOpen(true)}
            className="ml-auto text-[10px] font-semibold bg-cyan-500 hover:bg-cyan-600 transition-colors text-white px-3 py-1 rounded-full whitespace-nowrap cursor-pointer shadow-sm"
          >
            Follow-up
          </button>
        </div>
        <div className={`p-4 space-y-2 text-[11px] leading-relaxed ${aiBody}`}>
          <p>
            Patient Name 001 is clinically stable with normal recent vitals. No
            new symptoms or concerns were noted in today's review.
          </p>
          <p>Continue current medications and routine monitoring.</p>
        </div>
      </div>

      {/* Modal */}
      <FollowUpModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
