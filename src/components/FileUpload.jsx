import { useState } from "react";
import { uploadFile } from "../services/api";

export default function FileUpload({ type }) {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) return alert("Select a file first");
    const res = await uploadFile(type, file);
    setMessage(`Uploaded ${res.filename} with ${res.rows} rows`);
  };

  return (
    <div>
      <h2>Upload {type.replace("_", " ")}</h2>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
      <p>{message}</p>
    </div>
  );
}
