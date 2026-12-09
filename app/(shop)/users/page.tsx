"use client";
import { useState } from "react";
import UserListComponent from "@/components/UserListComponent";
import UserCreationForm from "@/components/UserCreation";

export default function UserDashboard() {
    const [activeTab, setActiveTab] = useState(false);

    return (
        <main className="min-h-screen bg-gray-100 p-6">

            {/* Toggle Button */}
            <div className="flex justify-center items-center gap-4 mb-6">

                <span className="font-semibold text-gray-700">
                    User List
                </span>

                <button
                    onClick={() => setActiveTab(!activeTab)}
                    className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                        activeTab ? "bg-blue-600" : "bg-gray-400"
                    }`}
                >
                    <span
                        className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
                            activeTab ? "translate-x-7" : "translate-x-0"
                        }`}
                    />
                </button>

                <span className="font-semibold text-gray-700">
                    Create User
                </span>

            </div>

            {/* Content */}
            <div>
                {activeTab ? (
                    <UserCreationForm />
                ) : (
                    <UserListComponent />
                )}
            </div>

        </main>
    );
}
