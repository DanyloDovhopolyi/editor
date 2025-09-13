import { FC } from "react";
import { Column as ColumnType, Selection, ContentType, SelectionType } from "../../types/editor";
import { Column } from "../column";
import { ImagePlaceholder } from "../image-placeholder";
import { Markdown } from "../markdown";

export interface InteractiveColumnProps {
  column: ColumnType;
  onSelect: () => void;
  selection?: Selection;
}

export const InteractiveColumn: FC<InteractiveColumnProps> = ({ column, onSelect, selection }) => {
  const isColumnSelected = selection?.type === SelectionType.COLUMN && selection.id === column.id;

  const renderContent = () => {
    if (!column.content) {
      return <div className="column:empty" />;
    }

    switch (column.content.type) {
      case ContentType.TEXT:
        return <Markdown className={`text-align-${column.content.alignment}`}>{column.content.text}</Markdown>;
      case ContentType.IMAGE:
        return column.content.url ? <img src={column.content.url} alt="" /> : <ImagePlaceholder />;
      default:
        return null;
    }
  };

  return (
    <Column selected={isColumnSelected} onSelect={onSelect}>
      {renderContent()}
    </Column>
  );
};
