import { Ico, IC } from "../../icons";
import { useTheme } from "../ThemeContext";

function PTag({ color, children }) {
  return (
    <span
      className={`${color} text-white text-[10px] px-2 py-[2px] rounded-full font-medium whitespace-nowrap`}
    >
      {children}
    </span>
  );
}

export default function PatientBanner() {
  const { dark } = useTheme();

  return (
    <div
      className={`px-4 py-3 sm:px-5 flex flex-col md:flex-row md:items-center gap-4 transition-colors duration-300
      ${dark ? "bg-[#040c12]" : "bg-[#0e2d3c]"}`}
    >
      <div className="flex items-start gap-4 flex-1">
        {/* Avatar */}
        <div className="relative shrink-0 mt-1 md:mt-0">
          <div className="w-12 h-12 md:w-[52px] md:h-[52px] rounded-xl bg-slate-500 flex items-center justify-center text-white text-lg font-bold">
            LS
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 md:w-5 md:h-5 rounded-full bg-cyan-400 flex items-center justify-center">
            <Ico path={IC.check} size={10} stroke="white" />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 mb-1.5 md:mb-2">
            <h1 className="text-white text-base md:text-[17px] font-bold mr-1">Laura Sam</h1>
            <PTag color="bg-purple-600">🗓 10 Nov 2000 (25 yrs)</PTag>
            <PTag color="bg-sky-600">♂ Male</PTag>
            <PTag color="bg-amber-600">🌍 Asian</PTag>
            <PTag color="bg-emerald-600">🩸 O +ve</PTag>
          </div>
          <div className="flex flex-wrap gap-x-3 md:gap-x-5 gap-y-1 md:gap-y-0.5 text-[10px] md:text-[11px] text-white/60">
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Ico path={IC.idcard} size={11} /> MRN123456
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Ico path={IC.mail} size={11} /> patient@gmail.com
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Ico path={IC.phone} size={11} /> +91 9876543210
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap hidden sm:flex">
              <Ico path={IC.phone} size={11} /> +91 9876543210
            </span>
          </div>
        </div>
      </div>

      {/* Appt + End Visit */}
      <div className="flex items-center justify-between md:justify-end shrink-0 gap-3 md:gap-4 mt-2 md:mt-0 pt-3 md:pt-0 border-t border-white/10 md:border-none">
        <div className="text-left md:text-right text-[10px] md:text-[11px] text-white/60 leading-tight md:leading-5">
          <div>
            Appt. ID: <span className="text-white font-medium">Scheduled</span>
          </div>
          <div>
            Status: <span className="text-white font-medium">Scheduled</span>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <Ico path={IC.chevD} size={14} cls="text-white/40 hidden md:block" />
          <button className="bg-red-500 hover:bg-red-600 text-white text-[11px] md:text-[12px] font-semibold px-3 py-1.5 md:px-4 md:py-2 rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap">
            End Visit <Ico path={IC.chevR} size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
