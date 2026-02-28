import { useTheme } from "../ThemeContext";

export default function SectionCard({ shadow, title, bg = "", borderColor = "", children }) {
  const { dark } = useTheme();

  const containerClass = dark
    ? `rounded-2xl p-4 border border-[#1e3a5f]/30 bg-[#0a1c27]`
    : `rounded-2xl p-4 border ${borderColor} ${bg}`;

  const titleClass = dark ? "text-gray-100" : "text-gray-900";

  return (
    <div className={`${containerClass} flex flex-col`}>
      {title && (
        <h3 className={`text-[15px] font-bold mb-4 ${titleClass}`}>
          {title}
        </h3>
      )}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
