import { FC } from "react";

export interface PageSectionProps {
  onAddRow: () => void;
}

export const PageSection: FC<PageSectionProps> = ({ onAddRow }) => {
  return (
    <div className="section">
      <div className="section-header">Page</div>
      <div className="actions">
        <button className="action" type="button" onClick={onAddRow}>
          Add row
        </button>
      </div>
    </div>
  );
};
