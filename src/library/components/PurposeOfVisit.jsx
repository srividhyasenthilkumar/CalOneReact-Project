import { Ico, IC } from "../../icons";
import { useTheme } from "../ThemeContext";
import SectionCard from "./SectionCard";

function ExpandBtn() {
  return (
    <button className="w-6 h-6 rounded-[5px] bg-[#0e2d3c] flex items-center justify-center hover:opacity-80 transition-opacity">
      <Ico path={IC.external} size={10} cls="text-white" />
    </button>
  );
}

export default function PurposeOfVisit() {
  const { dark } = useTheme();

  const label = dark ? "text-gray-400" : "text-gray-600";
  const cardBg = dark
    ? "bg-[#091520] border-sky-900/40"
    : "bg-white border-sky-100";
  const heading = dark ? "text-gray-100" : "text-gray-800";
  const body = dark ? "text-gray-400" : "text-gray-600";
  const meta = dark ? "text-gray-600" : "text-gray-400";

  return (
    <SectionCard
      title="Purpose of visit"
      bg="bg-sky-50"
      borderColor="border-sky-100"
    >
      {/* Chief Complaint */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[12px] font-semibold ${label}`}>
            Chief Compliant
          </span>
          <ExpandBtn />
        </div>
        <div
          className={`rounded-lg border border-l-4 border-l-cyan-400 p-3 transition-colors ${cardBg}`}
        >
          <p className={`text-[13px] font-semibold mb-1 ${heading}`}>
            Fever, Body Pain
          </p>
          <p className={`text-[11px] leading-relaxed ${body}`}>
            It's been feeling fever for about 3 days and not getting better.
          </p>
        </div>
      </div>

      {/* Recent Visit */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[12px] font-semibold ${label}`}>
            Recent Visit
          </span>
          <ExpandBtn />
        </div>
        <div
          className={`rounded-lg border border-l-4 border-l-cyan-400 p-3 transition-colors ${cardBg}`}
        >
          <p className={`text-[11px] leading-relaxed ${body}`}>
            Symptoms and recent HbA1c indicate uncontrolled Type 2 Diabetes.
            Mild dehydration noted.
          </p>
          <p
            className={`text-[11px] mt-2 ${dark ? "text-gray-500" : "text-gray-500"}`}
          >
            No signs of acute complications.
          </p>
          <p className={`text-right text-[10px] mt-3 ${meta}`}>21 Nov 25</p>
        </div>
      </div>

      {/* Vaccinations */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[12px] font-semibold ${label}`}>
            Vaccinations
          </span>
          <ExpandBtn />
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-500 hover:bg-blue-600 text-white text-[12px] font-semibold px-4 py-2 rounded-lg transition-colors">
            BCG
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white text-[12px] font-semibold px-4 py-2 rounded-lg transition-colors">
            Covishield
          </button>
        </div>
      </div>
    </SectionCard>
  );
}
