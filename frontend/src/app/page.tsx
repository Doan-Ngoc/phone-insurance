// export default function Page() {
//   return <h1>Hello, Next.js!</h1>
// }

"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/hello")
      .then(r => r.json())
      .then(setData)
      .catch(() => setErr("Failed to load"));
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>Proxy test</h1>
      {err && <p>{err}</p>}
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
