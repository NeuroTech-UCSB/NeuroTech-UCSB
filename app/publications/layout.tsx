import type { ReactNode } from "react";
import { PublishingSwitchNav } from "./PublishingSwitchNav";
import "./publishing.css";

export default function PublicationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="publishing-page">
      <div className="film-grain" aria-hidden="true" />
      <div className="publishing-container">
        <PublishingSwitchNav />
        {children}
      </div>
    </div>
  );
}
