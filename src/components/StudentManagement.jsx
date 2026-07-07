import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import AddStudentModal from "./AddStudentModal";

import {
    getStudents,
    addStudent,
    deleteStudent,
    updateStudent,
} from "../api/studentApi";

export default function StudentManagement() {
    const [students, setStudents] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState("");
    const [selectedStudent, setSelectedStudent] = useState(null);

    function handleEdit(student) {
        setSelectedStudent(student);
        setShowModal(true);
    }

    // Load Students
    async function loadStudents() {
        const data = await getStudents();
        setStudents(data);
    }

    // Run once when component loads
    useEffect(() => {
        loadStudents();
    }, []);

    // Add Student
    async function handleAdd(student) {
        await addStudent(student);
        loadStudents();
    }

    // Delete Student
    async function handleDelete(id) {
        await deleteStudent(id);
        loadStudents();
    }

    async function handleUpdate(student) {
        await updateStudent(student.id, student);
        loadStudents();
    }

    // Update Student
    async function handleUpdate(student) {
        await updateStudent(student.id, student);
        loadStudents();
    }

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex min-h-screen bg-[#0f1c17]">
            <Sidebar />

            <main className="flex-1 p-10">
                {/* Header */}
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <p className="uppercase tracking-[4px] text-xs text-[#d4a75b]">
                            Registry
                        </p>

                        <h1 className="text-5xl font-serif font-bold text-[#f5ead6] mt-2">
                            Student Management
                        </h1>

                        <p className="text-gray-400 mt-2">
                            {filteredStudents.length} of {students.length} students shown
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setSelectedStudent(null);
                            setShowModal(true);
                        }}
                        className="bg-[#d4a75b] px-6 py-3 rounded font-semibold hover:bg-[#c89944] transition"
                    >
                        + Add Student
                    </button>
                </div>

                {/* Card */}
                <div className="bg-[#efe7d5] rounded-lg p-6">

                    {/* Filters */}
                    <div className="flex flex-wrap gap-4 mb-6">

                        <input
                            type="text"
                            placeholder="Search by name, ID, email or phone..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="flex-1 min-w-[260px] p-3 rounded border"
                        />

                        <select className="border rounded p-3">
                            <option>All Departments</option>
                        </select>

                        <select className="border rounded p-3">
                            <option>All Years</option>
                        </select>

                        <select className="border rounded p-3">
                            <option>All Status</option>
                        </select>

                        <button className="border px-4 rounded">
                            Clear Filters
                        </button>

                    </div>

                    {/* Table */}
                    <table className="w-full">

                        <thead>
                            <tr className="border-b text-left text-sm uppercase tracking-wider text-gray-500">
                                <th className="py-3">Student ID</th>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Year</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredStudents.map((student) => (

                                <tr
                                    key={student.id}
                                    className="border-b hover:bg-[#f8f3e7]"
                                >
                                    <td className="py-4">
                                        <span className="border border-[#d4a75b] px-3 py-1 rounded text-[#a06c21]">
                                            {student.id}
                                        </span>
                                    </td>

                                    <td>
                                        <h3 className="font-semibold">
                                            {student.name}
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            {student.email}
                                        </p>
                                    </td>

                                    <td>{student.department}</td>

                                    <td>{student.year}</td>

                                    <td>

                                        <span
                                            className={`px-3 py-1 rounded text-xs font-semibold ${student.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {student.status.toUpperCase()}
                                        </span>

                                    </td>

                                    <td>
                                        <div className="flex gap-2">

                                            <button className="border w-9 h-9 rounded">
                                                👁
                                            </button>

                                            <button
                                                onClick={() => handleEdit(student)}
                                                className="border w-9 h-9 rounded"
                                            >
                                                ✏
                                            </button>

                                            <button
                                                onClick={() => handleDelete(student.id)}
                                                className="border w-9 h-9 rounded"
                                            >
                                                🗑
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {/* Footer */}
                    <div className="flex justify-between items-center mt-6">

                        <p className="text-gray-500">
                            Showing {filteredStudents.length} of {students.length}
                        </p>

                        <div className="flex gap-3">


                            <span className="flex items-center">
                                Page 1
                            </span>

                            <button className="border px-4 py-2 rounded bg-white">
                                Next →
                            </button>

                        </div>

                    </div>

                </div>

                {showModal && (
                    <AddStudentModal
                        closeModal={() => {
                            setShowModal(false);
                            setSelectedStudent(null);
                        }}
                        student={selectedStudent}
                        onSave={selectedStudent ? handleUpdate : handleAdd}
                    />
                )}
            </main>
        </div>
    );
}