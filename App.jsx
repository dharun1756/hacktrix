import React, { useState } from "react";

function App() {
  const [attendanceFile, setAttendanceFile] = useState(null);
  const [marksFile, setMarksFile] = useState(null);
  const [paymentFile, setPaymentFile] = useState(null);
  const [predictions, setPredictions] = useState([]);

  const backendURL = "http://127.0.0.1:8000"; // Change if needed

  // Upload a single file
  const uploadFile = async (file, endpoint) => {
    if (!file) return alert("Please select a file first!");
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${backendURL}/${endpoint}/`, {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    alert(`Uploaded ${data.filename} with ${data.rows} rows`);
  };

  // Fetch prediction from backend (all three files must be uploaded)
  const fetchPrediction = async () => {
    try {
      // 1️⃣ Load all files as JSON for prediction
      // In production, you can merge files in backend
      const attendance = await readExcel(attendanceFile);
      const marks = await readExcel(marksFile);
      const payment = await readExcel(paymentFile);

      // Merge by student_id
      const merged = attendance.map((att) => {
        const markRow = marks.find(m => m.student_id === att.student_id) || {};
        const payRow = payment.find(p => p.student_id === att.student_id) || {};
        return {
          student_id: att.student_id,
          attendance: att.attendance,
          marks: markRow.marks || 0,
          payment_status: payRow.payment_status || 0
        };
      });

      // Send to prediction endpoint
      const res = await fetch(`${backendURL}/predict_dropout/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(merged)
      });
      const result = await res.json();
      setPredictions(result);
    } catch (err) {
      console.error(err);
      alert("Error in predicting dropout!");
    }
  };

  // Utility to read Excel file in browser
  const readExcel = async (file) => {
    if (!file) return [];
    const XLSX = await import("xlsx");
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(worksheet);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dropout Prediction Dashboard</h1>

      <div className="mb-4">
        <label>Attendance Excel: </label>
        <input type="file" onChange={(e) => setAttendanceFile(e.target.files[0])} />
        <button onClick={() => uploadFile(attendanceFile, "upload_attendance")}>Upload</button>
      </div>

      <div className="mb-4">
        <label>Marks Excel: </label>
        <input type="file" onChange={(e) => setMarksFile(e.target.files[0])} />
        <button onClick={() => uploadFile(marksFile, "upload_marks")}>Upload</button>
      </div>

      <div className="mb-4">
        <label>Payment Excel: </label>
        <input type="file" onChange={(e) => setPaymentFile(e.target.files[0])} />
        <button onClick={() => uploadFile(paymentFile, "upload_payment")}>Upload</button>
      </div>

      <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={fetchPrediction}>
        Predict Dropout
      </button>

      {predictions.length > 0 && (
        <table className="mt-6 border-collapse border border-gray-400">
          <thead>
            <tr>
              <th className="border border-gray-400 px-2">Student ID</th>
              <th className="border border-gray-400 px-2">Attendance</th>
              <th className="border border-gray-400 px-2">Marks</th>
              <th className="border border-gray-400 px-2">Payment Status</th>
              <th className="border border-gray-400 px-2">Risk</th>
            </tr>
          </thead>
          <tbody>
            {predictions.map((p, i) => (
              <tr key={i}>
                <td className="border border-gray-400 px-2">{p.student_id}</td>
                <td className="border border-gray-400 px-2">{p.attendance}</td>
                <td className="border border-gray-400 px-2">{p.marks}</td>
                <td className="border border-gray-400 px-2">{p.payment_status}</td>
                <td className="border border-gray-400 px-2">{p.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
