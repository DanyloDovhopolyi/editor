import { FC } from "react";
import { Row } from "../../../types/editor";

export interface RowSectionProps {
  selectedRow: Row;
  onAddColumn: (rowId: string) => void;
}

export const RowSection: FC<RowSectionProps> = ({ selectedRow, onAddColumn }) => {
  const handleAddColumn = () => {
    onAddColumn(selectedRow.id);
  };

  return (
    <div className="section">
      <div className="section-header">Row</div>
      <div className="actions">
        <button className="action" type="button" onClick={handleAddColumn}>
          Add column
        </button>
      </div>
    </div>
  );
};
