import type { ReactNode } from "react";
import { NeuralWaveCanvas } from "@/app/homepage/NeuralWaveCanvas";
import { PublishingSwitchNav } from "./PublishingSwitchNav";
import "./publishing.css";

export default function PublicationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="publishing-page">
      <NeuralWaveCanvas
        band={1}
        variant="ambient"
        className="publishing-ambient-waves"
      />
      <div className="wrap publishing-container">
        <PublishingSwitchNav />
        {children}
      </div>
    </div>
  );
}
