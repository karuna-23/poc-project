import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function AddStudentModal({
    closeModal,
    onSave,
    student,
}) {
    const [form, setForm] = useState({
        studentId: "",
        name: "",
        email: "",
        phone: "",
        gender: "",
        dateOfBirth: "",
        department: "",
        year: "",
        address: "",
        status: "Active",
    });

    useEffect(() => {
        if (student) {
            setForm(student);
        } else {
            setForm({
                studentId: "",
                name: "",
                email: "",
                phone: "",
                gender: "",
                dateOfBirth: "",
                department: "",
                year: "",
                address: "",
                status: "Active",
            });
        }
    }, [student]);

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-[#efe7d5] rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">

                {/* Header */}
                <div className="flex justify-between items-center border-b px-8 py-5">
                    <h2 className="text-4xl font-serif font-bold text-[#1d2a23]">
                        {student ? "Edit Student" : "Add Student"}
                    </h2>
                    <button
                        onClick={closeModal}
                        className="text-gray-600 hover:text-red-500 transition"
                    >
                        <X size={28} />
                    </button>
                </div>

                {/* Form */}
                <div className="p-8 grid md:grid-cols-2 gap-6">

                    <div>
                        <label className="block mb-2 font-medium">
                            Student ID
                        </label>

                        <input
                            type="text"
                            placeholder="Student ID"
                            value={form.studentId}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    studentId: e.target.value,
                                })
                            }
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b] outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Student Name
                        </label>

                        <input
                            type="text"
                            placeholder="Full name"
                            value={form.name}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    name: e.target.value,
                                })
                            }
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b] outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    email: e.target.value,
                                })
                            }
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b] outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    phone: e.target.value,
                                })
                            }
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b] outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Gender
                        </label>

                        <select
                            value={form.gender}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    gender: e.target.value,
                                })
                            }
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b]"
                        >
                            <option value="">Select...</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Date of Birth
                        </label>
                        <input
                            type="date"
                            value={form.dateOfBirth}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    dateOfBirth: e.target.value,
                                })
                            }
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b] outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Department
                        </label>

                        <select
                            value={form.department}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    department: e.target.value,
                                })
                            }
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b]"
                        >
                            <option value="">Select...</option>
                            <option value="Computer Science">Computer Science</option>
                            <option value="Mechanical">Mechanical</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Civil">Civil</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Academic Year
                        </label>

                        <select
                            value={form.year}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    year: e.target.value,
                                })
                            }
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b]"
                        >
                            <option value="">Select...</option>
                            <option value="1st Year">1st Year</option>
                            <option value="2nd Year">2nd Year</option>
                            <option value="3rd Year">3rd Year</option>
                            <option value="4th Year">4th Year</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="block mb-2 font-medium">
                            Address
                        </label>

                        <textarea
                            rows="3"
                            value={form.address}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    address: e.target.value,
                                })
                            }
                            placeholder="Street, City, State"
                            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-[#d4a75b] outline-none"
                        />
                    </div>
                </div>

                {/* Footer */}
                {/* Footer */}
                <div className="border-t px-8 py-5 flex justify-end gap-4">
                    <button
                        onClick={closeModal}
                        className="px-6 py-3 border rounded hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={() => {
                            onSave(form);
                            closeModal();
                        }}
                        className="px-6 py-3 bg-[#d4a75b] rounded font-semibold hover:bg-[#c89944] transition"
                    >
                        {student ? "Update Student" : "Save Student"}
                    </button>
                </div>

            </div>
        </div>
    );
}