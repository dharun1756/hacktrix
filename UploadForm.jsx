import React, { useState } from "react";

const UploadForm = ({ endpoint, label }) => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return setMessage("Please select a file!");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`http://127.0.0.1:8000/${endpoint}`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setMessage(`Uploaded: ${data.filename}`);
    } catch (err) {
      console.error(err);
      setMessage("Upload failed!");
    }
  };

  return (
    <div className="p-4 border rounded shadow-md w-96 mx-auto my-4">
      <h2 className="text-lg font-semibold mb-2">{label}</h2>
      <input type="file" accept=".xlsx, .xls" onChange={handleFileChange} />
      <button
        onClick={handleUpload}
        className="ml-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Upload
      </button>
      {message && <p className="mt-2 text-sm">{message}</p>}
    </div>
  );
};

export default UploadForm;
