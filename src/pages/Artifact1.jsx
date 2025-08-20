// src/pages/Artifact1.jsx
import ArtifactTemplate from "./_ArtifactTemplate.jsx";
import v1 from "../assets/videos/artifact1.mp4";   // ✅ import from src

export default function Artifact1() {
  return (
    <ArtifactTemplate
      title="קערת השבעה — הדמיה תלת־ממד ואנימציית שימוש"
      src={v1}                         // ✅ use the imported URL
      poster="/img/artifact1.png"      // if this lives in public/img
      // subtitles={{
      //   he: "/subtitles/artifact1_he.vtt",
      //   en: "/subtitles/artifact1_en.vtt",
      //   ar: "/subtitles/artifact1_ar.vtt",
      // }}
    />
  );
}
