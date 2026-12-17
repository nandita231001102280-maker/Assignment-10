import { useEffect, useState } from "react";
import { omdb } from "./api.js";

// Fetches whenever the parameters change and cancels outdated requests
export default function useOmdb(params) {
  const key = params ? JSON.stringify(params) : "";
  const [result, setResult] = useState({ key: "", data: null, error: "" });

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    omdb(JSON.parse(key), controller.signal)
      .then((data) => setResult({ key, data, error: "" }))
      .catch((err) => {
        if (err.name !== "AbortError") setResult({ key, data: null, error: err.message });
      });
    return () => controller.abort();
  }, [key]);

  const current = result.key === key;
  return {
    data: current ? result.data : null,
    error: current ? result.error : "",
    loading: Boolean(key) && !current,
  };
}
