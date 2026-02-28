import { Ico, IC } from "../icons";
import { useTheme } from "../library/ThemeContext";
import SectionCard from "../library/components/SectionCard";

const MEDICATIONS = [
  {
    name: "Metformin",
    dose: "500mg",
    timing: "Before food",
    schedule: "1-1-0-0",
  },
  {
    name: "Lisinopril",
    dose: "10mg",
    timing: "After food",
    schedule: "1-1-0-1",
  },
  {
    name: "Atorvastatin",
    dose: "20mg",
    timing: "With food",
    schedule: "1-1-0-1",
  },
];

const REPORTS = [
  "Blood test resul...",
  "MRL Scan",
  "Prescription - 1...",
  "After Visit Sum...",
  "Referral Letter -...",
];

function ExpandBtn() {
  return (
    <button className="w-6 h-6 rounded-[5px] bg-[#0e2d3c] flex items-center justify-center hover:opacity-80 transition-opacity">
      <Ico path={IC.external} size={10} cls="text-white" />
    </button>
  );
}

export default function MedicationDocs() {
  const { dark } = useTheme();

  const label = dark ? "text-gray-400" : "text-gray-600";
  const name = dark ? "text-gray-100" : "text-gray-800";
  const sub = dark ? "text-gray-500" : "text-gray-400";
  const divider = dark ? "border-teal-900/40" : "border-teal-100";
  const repRow = dark ? "border-teal-900/30" : "border-teal-100";

  return (
    <SectionCard
      title="Medication & documents"
      bg="bg-teal-50"
      borderColor="border-teal-100"
    >
      {/* Active Medication */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className={`text-[12px] font-semibold ${label}`}>
            Active Medication
          </span>
          <ExpandBtn />
        </div>
        <div className="space-y-3">
          {MEDICATIONS.map((med) => (
            <div key={med.name} className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-teal-500 mt-1.5 shrink-0" />
              <div>
                <span className={`text-[13px] font-semibold ${name}`}>
                  {med.name}
                </span>
                <span className={`text-[11px] ml-1 ${sub}`}>({med.dose})</span>
                <p className={`text-[11px] ${sub}`}>
                  {med.timing} • {med.schedule}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`border-t ${divider} my-3`} />

      {/* Recent Reports */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className={`text-[12px] font-semibold ${label}`}>
            Recent Reports
          </span>
          <ExpandBtn />
        </div>
        <div>
          {REPORTS.map((report) => (
            <div
              key={report}
              className={`flex items-center justify-between py-2 border-b last:border-0 ${repRow}`}
            >
              <div>
                <p className={`text-[12px] font-semibold ${name}`}>{report}</p>
                <p className={`text-[10px] ${sub}`}>15 Nov 25</p>
              </div>
              <button
                className={`transition-colors ${dark ? "text-gray-600 hover:text-teal-400" : "text-gray-400 hover:text-teal-600"}`}
              >
                <Ico path={IC.download} size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
