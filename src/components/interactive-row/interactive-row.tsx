import { FC } from "react";
import { Row, Selection } from "../../types/editor";
import { InteractiveColumn } from "../interactive-column";
import { Row as RowComponent } from "../row";

export interface InteractiveRowProps {
  row: Row;
  isSelected: boolean;
  onSelect: () => void;
  onColumnSelect: (columnId: string) => void;
  selection?: Selection;
}

export const InteractiveRow: FC<InteractiveRowProps> = ({ row, isSelected, onSelect, onColumnSelect, selection }) => {
  return (
    <RowComponent selected={isSelected} onSelect={onSelect}>
      {row.columns.map((column) => (
        <InteractiveColumn
          key={column.id}
          column={column}
          onSelect={() => onColumnSelect(column.id)}
          selection={selection}
        />
      ))}
    </RowComponent>
  );
};
