import React from "react";

export default function StudentDashboard({ user }) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome, {user.name}</h1>
      <p className="mb-4">This is your student dashboard.</p>
      {/* Add predictions, attendance, marks, etc. */}
    </div>
  );
}
