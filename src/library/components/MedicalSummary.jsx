import { Ico, IC } from "../../../src/icons";
import { useTheme } from "../ThemeContext";
import SectionCard from "./SectionCard";

export default function MedicalSummary() {
  const { dark } = useTheme();

  const label = dark ? "text-gray-400" : "text-gray-500";
  const value = dark ? "text-gray-100" : "text-gray-900";
  const subtext = dark ? "text-gray-500" : "text-gray-400";
  const badge = dark
    ? "bg-[#0a1c27] border-white/10 text-gray-300"
    : "bg-white border-gray-200 text-gray-600";
  const divider = dark ? "border-rose-900/40" : "border-rose-200";
  const row = dark ? "border-rose-900/30" : "border-rose-100";

  return (
    <div className="flex flex-col gap-3">
      <SectionCard
        title="Medical Summary"
        bg="bg-rose-50"
        borderColor="border-rose-100"
      >
        <div className="flex items-center justify-between mb-3">
          <span className={`text-[12px] font-semibold ${label}`}>
            Current Vitals
          </span>
          <button className="w-6 h-6 rounded-[5px] bg-[#0e2d3c] flex items-center justify-center">
            <Ico path={IC.external} size={10} cls="text-white" />
          </button>
        </div>

        {/* Heart Rate */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <div className={`flex items-center gap-1.5 text-[12px] ${label}`}>
              <Ico path={IC.heart} size={14} cls="text-red-500" />
              Heart Rate
            </div>
            <span
              className={`text-[10px] border px-2 py-0.5 rounded-md font-medium ${badge}`}
            >
              Normal
            </span>
          </div>
          <div className={`text-[22px] font-bold leading-tight ${value}`}>
            80 <span className={`text-[13px] font-normal ${subtext}`}>bpm</span>
          </div>
          <div className="mt-1.5 flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 rounded px-2 py-1 w-fit">
            <Ico path={IC.trending} size={11} />
            5% increased from last time
          </div>
        </div>

        <div className={`border-t ${divider} my-3`} />

        {/* BP */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className={`flex items-center gap-1.5 text-[12px] ${label}`}>
              <Ico path={IC.shield} size={14} cls="text-indigo-400" />
              BP
            </div>
            <span
              className={`text-[10px] border px-2 py-0.5 rounded-md font-medium ${badge}`}
            >
              Normal
            </span>
          </div>
          <div className={`text-[22px] font-bold leading-tight ${value}`}>
            60/100{" "}
            <span className={`text-[13px] font-normal ${subtext}`}>mmHG</span>
          </div>
          <div className="mt-1.5 flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 rounded px-2 py-1 w-fit">
            <Ico path={IC.trending} size={11} />
            5% increased from last time
          </div>
        </div>
      </SectionCard>

      {/* Lifestyle Factor */}
      <SectionCard
        title="Lifestyle Factor"
        bg="bg-rose-50"
        borderColor="border-rose-100"
      >
        <div className="space-y-1">
          {[
            ["Relationship", "Married"],
            ["Smoking", "Non-Smoker"],
            ["Alcohol", "Occasional"],
            ["Exercise", "3x/week"],
            ["Occupation", "Doctor"],
            ["Food Pref.", "Non-Veg"],
            ["Dietary Intake", "200 Cal"],
          ].map(([k, v]) => (
            <div
              key={k}
              className={`flex items-center justify-between py-1 border-b last:border-0 ${row}`}
            >
              <span className={`text-[12px] ${label}`}>{k}</span>
              <span
                className={`text-[12px] font-semibold ${dark ? "text-gray-200" : "text-gray-800"}`}
              >
                {v}
              </span>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
