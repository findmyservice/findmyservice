import { ArrowUpRight } from "lucide-react";

export default function DashboardStatCard({
  title,
  value = 0,
  description,
  icon: Icon,
  color = "maroon",
}) {
  const colorStyles = {
    maroon: {
      bg: "bg-[#641E32]/5",
      iconBg: "bg-[#641E32]",
      iconColor: "text-white",
      border: "border-[#641E32]/10",
    },
    gold: {
      bg: "bg-[#D4A373]/10",
      iconBg: "bg-[#D4A373]",
      iconColor: "text-[#641E32]",
      border: "border-[#D4A373]/20",
    },
    green: {
      bg: "bg-green-50",
      iconBg: "bg-green-500",
      iconColor: "text-white",
      border: "border-green-100",
    },
    blue: {
      bg: "bg-blue-50",
      iconBg: "bg-blue-500",
      iconColor: "text-white",
      border: "border-blue-100",
    },
    purple: {
      bg: "bg-purple-50",
      iconBg: "bg-purple-500",
      iconColor: "text-white",
      border: "border-purple-100",
    },
    orange: {
      bg: "bg-orange-50",
      iconBg: "bg-orange-500",
      iconColor: "text-white",
      border: "border-orange-100",
    },
  };

  const style = colorStyles[color] || colorStyles.maroon;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border ${style.border} bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
    >
      {/* Decorative background */}
      <div
        className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${style.bg} transition-transform duration-500 group-hover:scale-150`}
      />

      <div className="relative flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#292329]">
            {value}
          </h2>

          {description && (
            <p className="mt-2 text-xs text-gray-500">
              {description}
            </p>
          )}
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor} shadow-sm`}
        >
          {Icon && <Icon size={22} />}
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-between">
        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-100">
          <div
            className={`h-full w-2/3 rounded-full ${style.iconBg}`}
          />
        </div>

        <ArrowUpRight
          size={16}
          className="text-gray-300 transition group-hover:text-[#641E32]"
        />
      </div>
    </div>
  );
}