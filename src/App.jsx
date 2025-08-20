// src/App.jsx  (routes to match /artifact/:id while keeping your 4 pages)
import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Home from "./pages/Home.jsx";
import Artifact1 from "./pages/Artifact1.jsx";
import Artifact2 from "./pages/Artifact2.jsx";
import Artifact3 from "./pages/Artifact3.jsx";
import Artifact4 from "./pages/Artifact4.jsx";

const WS_URL =  import.meta.env.VITE_WS_URL;

function ArtifactRouter({ id }) {
  switch (id) {
    case "1": return <Artifact1 />;
    case "2": return <Artifact2 />;
    case "3": return <Artifact3 />;
    case "4": return <Artifact4 />;
    default:  return <Home />;
  }
}

function ArtifactRouteWrapper() {
  const id = window.location.pathname.split("/").pop();
  return <ArtifactRouter id={id} />;
}

export default function App() {
  const navigate = useNavigate();
  const [connected, setConnected] = useState(false);
  const wsRef = useRef(null);
  const reconnectTimerRef = useRef(null);
  const pingTimerRef = useRef(null);

  useEffect(() => {
    const connect = () => {
      try {
        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => {
          setConnected(true);
          pingTimerRef.current = setInterval(() => {
            try { ws.readyState === 1 && ws.send("PING"); } catch {}
          }, 20000);
        };

        //ws.onmessage = (e) => {
         // const msg = typeof e.data === "string" ? e.data.trim().toUpperCase() : "";
          //if (msg === "HOME") navigate("/");
        //};
        // ...other imports and code...

        ws.onmessage = (e) => {
          const msg = typeof e.data === "string" ? e.data.trim().toUpperCase() : "";
          console.log("WebSocket message received:", msg); // <-- ADD THIS LINE
          if (msg === "HOME") navigate("/");
        };

        ws.onerror = () => { try { ws.close(); } catch {} };
        ws.onclose = () => {
          setConnected(false);
          clearInterval(pingTimerRef.current);
          reconnectTimerRef.current = setTimeout(connect, 2000);
        };
      } catch {}
    };

    connect();

    const preventZoom = (e) => { if (e.touches && e.touches.length > 1) e.preventDefault(); };
    document.addEventListener("touchmove", preventZoom, { passive: false });

    const onVis = () => {
      if (document.visibilityState === "hidden") { try { wsRef.current?.close(); } catch {} }
      else if (!wsRef.current || wsRef.current.readyState > 1) connect();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      document.removeEventListener("touchmove", preventZoom);
      document.removeEventListener("visibilitychange", onVis);
      clearTimeout(reconnectTimerRef.current);
      clearInterval(pingTimerRef.current);
      try { wsRef.current?.close(); } catch {}
    };
  }, [navigate]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artifact/:id" element={<ArtifactRouteWrapper />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <div style={{
        position: "fixed", right: 12, bottom: 12,
        width: 14, height: 14, borderRadius: "50%",
        background: connected ? "#2ecc71" : "#e74c3c",
        boxShadow: "0 0 10px rgba(0,0,0,.35)"
      }} />
    </>
  );
}
