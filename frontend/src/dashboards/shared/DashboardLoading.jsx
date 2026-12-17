import { LoaderCircle, Wrench } from "lucide-react";

export default function DashboardLoading({
  message = "Loading your dashboard...",
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6">
      {/* Logo Icon */}
      <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#641E32] shadow-xl">
        <Wrench size={34} className="text-[#D4A373]" />

        <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
          <LoaderCircle
            size={18}
            className="animate-spin text-[#641E32]"
          />
        </div>
      </div>

      {/* Loading Text */}
      <h2 className="text-xl font-bold text-[#641E32]">
        Find My Service
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        {message}
      </p>

      {/* Loading Bar */}
      <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-gray-200">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[#D4A373]" />
      </div>
    </div>
  );
}