import { FC } from "react";
import { useContentEditor } from "../../hooks/useContentEditor";
import { Column, Content, ContentType, Row, Selection, SelectionType, TTextAlignment } from "../../types/editor";
import { ColumnSection, ImageSection, PageSection, RowSection, TextSection } from "./sections";

export interface PropertiesPanelProps {
  selection: Selection;
  selectedRow?: Row | null;
  selectedColumn?: Column | null;
  onAddRow: () => void;
  onAddColumn: (rowId: string) => void;
  onUpdateColumnContent: (columnId: string, content: Content) => void;
  onUpdateTextAlignment: (columnId: string, alignment: TTextAlignment) => void;
}

export const PropertiesPanel: FC<PropertiesPanelProps> = ({
  selection,
  selectedRow,
  selectedColumn,
  onAddRow,
  onAddColumn,
  onUpdateColumnContent,
  onUpdateTextAlignment,
}) => {
  const {
    textContent,
    imageUrl,
    contentType,
    handleContentTypeChange,
    handleTextChange,
    handleImageUrlChange,
    handleAlignmentChange,
  } = useContentEditor({ selectedColumn, onUpdateColumnContent, onUpdateTextAlignment });

  const isRowSelected = selection.type === SelectionType.ROW && selectedRow;
  const isColumnSelected = selection.type === SelectionType.COLUMN && selectedColumn;
  const isTextContent = isColumnSelected && contentType === ContentType.TEXT;
  const isImageContent = isColumnSelected && contentType === ContentType.IMAGE;

  return (
    <div className="properties">
      <PageSection onAddRow={onAddRow} />

      {isRowSelected && <RowSection selectedRow={selectedRow} onAddColumn={onAddColumn} />}

      {isColumnSelected && <ColumnSection contentType={contentType} onContentTypeChange={handleContentTypeChange} />}

      {isTextContent && (
        <TextSection
          selectedColumn={selectedColumn}
          textContent={textContent}
          onTextChange={handleTextChange}
          onAlignmentChange={handleAlignmentChange}
        />
      )}

      {isImageContent && <ImageSection imageUrl={imageUrl} onImageUrlChange={handleImageUrlChange} />}
    </div>
  );
};
