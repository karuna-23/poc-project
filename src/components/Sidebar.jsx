import { useNavigate } from "react-router-dom";
import { LayoutDashboard, GraduationCap } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="w-full lg:w-72 lg:min-h-screen bg-[#1b2d25] text-[#f5ead6] flex flex-col border-r border-[#304338]">

      {/* Logo */}
      <div className="p-8 border-b border-[#304338]">
        <p className="uppercase tracking-[4px] text-xs text-[#d4a75b]">
          Est. Records Office
        </p>

        <h1 className="text-5xl font-serif font-bold mt-2">
          Registrar
        </h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-5 py-8">

        {/* Dashboard Button */}
        <button
          onClick={() => navigate("/")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-md bg-[#384030] text-[#d4a75b] border border-[#6d5b38] hover:bg-[#4a533f] transition"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        {/* Student Management Button */}
        <button
          onClick={() => navigate("/students")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-md bg-[#384030] text-[#d4a75b] border border-[#6d5b38] hover:bg-[#4a533f] transition"
        >
          <GraduationCap size={20} />
          Student Management
        </button>

      </nav>

      {/* Footer */}
      <div className="border-t border-[#304338] p-6">
        <p className="text-gray-400 text-sm">
          Student Management System
        </p>

        <p className="text-xs text-gray-500 mt-1">
          v1.0 — Local Session Data
        </p>
      </div>

    </aside>
  );
}