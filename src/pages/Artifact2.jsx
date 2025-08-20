// src/pages/Artifact1.jsx
import ArtifactTemplate from "./_ArtifactTemplate.jsx";
import v1 from "../assets/videos/artifact1.mp4";   // ✅ import from src

export default function Artifact2() {
  return (
    <ArtifactTemplate
      title="Artifact 2 — 3D → Use Case Animation"
      src={v1}                         // ✅ use the imported URL
            poster="/img/artifact2.png"      // if this lives in public/img

    />
  );
}
