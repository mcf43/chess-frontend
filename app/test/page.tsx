"use client";
import { useState } from "react";
import axios from "axios";

export default function PaymentPage() {
  const [responseData, setResponseData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.post("http://localhost:5000/api/pay", {
        lang: "MN",
        payeeCode: "ME_402599",
        posNo: "1",
        tranAmnt: 250,
        tranDesc: "gu",
        invoiceId: "jj",
        expireDay: 0,
        qrCode: "",
      });
      setResponseData(res.data);
    } catch (err: any) {
      const errorMsg = err.response?.data
        ? JSON.stringify(err.response.data, null, 2)
        : err.message;
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full mb-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors"
      >
        {loading ? "Төлбөр явагдаж байна..." : "Төлбөр төлөх"}
      </button>

      {error && (
        <pre className="mb-4 p-4 text-red-600 bg-red-100 rounded">{error}</pre>
      )}

      <div className="p-6 border rounded-xl shadow-lg bg-white flex flex-col gap-4">
        <h2 className="text-xl font-bold text-gray-700 mb-2">
          Payment Details
        </h2>
        <div className="mt-4 flex justify-center">{`${responseData}`}</div>
      </div>
    </div>
  );
}
