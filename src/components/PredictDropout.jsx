import { useState } from "react";
import { predictDropout } from "../services/api";

export default function PredictDropout() {
  const [data, setData] = useState([
    { student_id: 1, attendance: 90, marks: 80, payment_status: 1 }
  ]);
  const [result, setResult] = useState([]);

  const handlePredict = async () => {
    const res = await predictDropout(data);
    setResult(res);
  };

  return (
    <div>
      <h2>Predict Dropout Risk</h2>
      <button onClick={handlePredict}>Predict</button>
      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}
