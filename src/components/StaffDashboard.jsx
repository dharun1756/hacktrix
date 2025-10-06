import React, { useState } from "react";
import { uploadFile } from "../services/api";

export default function StaffDashboard() {
  const [message, setMessage] = useState("");

  const handleUpload = async (e, endpoint) => {
    const file = e.target.files[0];
    if (!file) return;
    const res = await uploadFile(endpoint, file);
    setMessage(JSON.stringify(res));
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Staff Dashboard</h1>

      <input type="file" onChange={(e) => handleUpload(e, "upload_attendance")} />
      <input type="file" onChange={(e) => handleUpload(e, "upload_marks")} />
      <input type="file" onChange={(e) => handleUpload(e, "upload_payment")} />

      {message && <p className="mt-4">{message}</p>}
    </div>
  );
}
