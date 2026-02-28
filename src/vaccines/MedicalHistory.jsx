import { Ico, IC } from "../icons";
import { useTheme } from "../library/ThemeContext";
import SectionCard from "../library/components/SectionCard";

function ExpandBtn() {
  return (
    <button className="w-6 h-6 rounded-[5px] bg-[#0e2d3c] flex items-center justify-center hover:opacity-80 transition-opacity">
      <Ico path={IC.external} size={10} cls="text-white" />
    </button>
  );
}

export default function MedicalHistory() {
  const { dark } = useTheme();
  const label = dark ? "text-gray-400" : "text-gray-600";

  return (
    <SectionCard
      title="Medical History"
      bg="bg-orange-50"
      borderColor="border-orange-100"
    >
      {/* Existing Conditions */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[12px] font-semibold ${label}`}>
            Existing Conditions
          </span>
          <ExpandBtn />
        </div>
        <div className="bg-orange-500 rounded-xl px-4 py-3">
          <p className="text-orange-200 text-[10px] font-semibold mb-0.5">
            ICD-10 · E11
          </p>
          <p className="text-white font-bold text-[14px]">Type 2 Diabetes</p>
        </div>
      </div>

      {/* Allergies */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[12px] font-semibold ${label}`}>
            Allergies
          </span>
          <ExpandBtn />
        </div>
        <div className="space-y-2">
          {[
            { code: "ICD-10 · Z88.0", name: "Penicillin" },
            { code: "ICD-10 · Z88.2", name: "Sulfa Drugs" },
          ].map((a) => (
            <div
              key={a.name}
              className="bg-red-500 rounded-xl px-4 py-2.5 flex items-center justify-between"
            >
              <div>
                <p className="text-red-200 text-[10px] font-semibold mb-0.5">
                  {a.code}
                </p>
                <p className="text-white font-bold text-[13px]">{a.name}</p>
              </div>
              <span className="text-[10px] font-semibold text-white bg-red-700/50 border border-red-300/30 px-2 py-0.5 rounded-full">
                Critical
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Procedures / Surgeries */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[12px] font-semibold ${label}`}>
            Procedures/Surgeries
          </span>
          <ExpandBtn />
        </div>
        <div className="space-y-2">
          {[
            { code: "ICD-10 · T31", name: "Burns" },
            { code: "ICD-10 · T30", name: "Brain Surgery" },
          ].map((p) => (
            <div key={p.name} className="bg-yellow-400 rounded-xl px-4 py-2.5">
              <p className="text-yellow-900/60 text-[10px] font-semibold mb-0.5">
                {p.code}
              </p>
              <p className="text-white font-bold text-[13px]">{p.name}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
