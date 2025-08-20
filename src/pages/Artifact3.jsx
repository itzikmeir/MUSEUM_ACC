import ArtifactTemplate from "./_ArtifactTemplate.jsx";
import v1 from "../assets/videos/artifact1.mp4";   // ✅ import from src


export default function Artifact3() {
  return (
    <ArtifactTemplate
      title="Artifact 3 — 3D → Use Case Animation"
      src={v1}                         // ✅ use the imported URL
      poster="/img/artifact1.png"      // if this lives in public/img

    />
  );
}
