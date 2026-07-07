import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import students from "../data/students";

function Card({ title, value }) {
    return (
        <div className="bg-[#efe7d5] rounded-md p-6 border-t-4 border-[#d4a75b] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <p className="uppercase tracking-[4px] text-xs text-gray-600">
                {title}
            </p>

            <h2 className="text-5xl font-serif font-bold text-[#1d2a23] mt-3">
                {value}
            </h2>
        </div>
    );
}

export default function Dashboard() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    const totalStudents = students.length;

    const activeStudents = students.filter(
        (student) => student.status === "Active"
    ).length;

    const inactiveStudents = students.filter(
        (student) => student.status === "Inactive"
    ).length;

    const departments = new Set(
        students.map((student) => student.department)
    ).size;

    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-[#0f1c17]">
            <Sidebar />

            <main className="flex-1 p-6 md:p-10 animate-fadeIn">

                {/* Header */}

                <div className="flex flex-col md:flex-row justify-between md:items-start gap-6 mb-10">
                    <div>
                        <p className="uppercase tracking-[4px] text-xs text-[#d4a75b]">
                            Overview
                        </p>

                        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#f5ead6] mt-2">
                            Dashboard
                        </h1>

                        <p className="text-gray-400 mt-3">
                            A quick summary of all student records currently on file.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate("/students")}
                        className="bg-[#d4a75b] px-6 py-3 rounded text-black font-semibold transition-all duration-300 hover:bg-[#c89944] hover:scale-105"
                    >
                        Go to Student Management →
                    </button>
                </div>
                {/* Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                    <Card title="TOTAL STUDENTS" value={totalStudents} />
                    <Card title="ACTIVE" value={activeStudents} />
                    <Card title="INACTIVE" value={inactiveStudents} />
                    <Card title="DEPARTMENTS" value={departments} />
                </div>

                {/* Search */}

                <div className="mt-10 mb-6">
                    <input
                        type="text"
                        placeholder="Search student..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full lg:w-96 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#d4a75b] transition"
                    />
                </div>

                {/* Recently Added Students */}

                <div className="bg-[#efe7d5] rounded-lg p-6">
                    <h2 className="text-3xl font-bold mb-6 text-[#1d2a23]">
                        Recently Added Students
                    </h2>

                    {filteredStudents.map((student) => (
                        <div
                            key={student.id}
                            className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 py-4 border-b last:border-none rounded transition-all duration-300 hover:bg-[#f7f2e8] hover:px-2"
                        >

                            <div>
                                <h3 className="font-semibold text-[#1d2a23]">
                                    {student.name}
                                </h3>

                                <p className="text-gray-600">
                                    {student.department} • {student.year}
                                </p>
                            </div>

                            <div className="text-right">
                                <span className="text-sm font-medium">{student.id}</span>

                                <p className="text-xs text-gray-500">{student.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}