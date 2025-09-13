import { FC } from "react";
import { EditorData, Selection, SelectionType } from "../../types/editor";
import { InteractiveRow } from "../interactive-row";
import { Stage } from "../stage";

export interface InteractiveStageProps {
  data: EditorData;
  selection: Selection;
  onSelect: (selection: Selection) => void;
}

export const InteractiveStage: FC<InteractiveStageProps> = ({ data, selection, onSelect }) => {
  const handleStageSelect = () => {
    onSelect({ type: SelectionType.STAGE });
  };

  return (
    <Stage selected={selection.type === SelectionType.STAGE} onSelect={handleStageSelect}>
      {data.rows.map((row) => (
        <InteractiveRow
          key={row.id}
          row={row}
          isSelected={selection.type === SelectionType.ROW && selection.id === row.id}
          onSelect={() => onSelect({ type: SelectionType.ROW, id: row.id })}
          onColumnSelect={(columnId) => onSelect({ type: SelectionType.COLUMN, id: columnId })}
          selection={selection}
        />
      ))}
    </Stage>
  );
};
