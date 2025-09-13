import { FC } from "react";
import { Column, ContentType, TextAlignment, TTextAlignment } from "../../../types/editor";
import { Icons } from "../../icons";

export interface TextSectionProps {
  selectedColumn: Column;
  textContent: string;
  onTextChange: (text: string) => void;
  onAlignmentChange: (alignment: TTextAlignment) => void;
}

export const TextSection: FC<TextSectionProps> = ({ selectedColumn, textContent, onTextChange, onAlignmentChange }) => {
  const getAlignmentIcon = (alignment: TTextAlignment) => {
    switch (alignment) {
      case TextAlignment.LEFT:
        return <Icons.TextAlignLeft />;
      case TextAlignment.CENTER:
        return <Icons.TextAlignCenter />;
      case TextAlignment.RIGHT:
        return <Icons.TextAlignRight />;
    }
  };

  return (
    <div className="section">
      <div className="section-header">Text</div>
      <div className="button-group-field">
        <label>Alignment</label>
        <div className="button-group">
          {([TextAlignment.LEFT, TextAlignment.CENTER, TextAlignment.RIGHT] as TTextAlignment[]).map(
            (alignment: TTextAlignment) => (
              <button
                key={alignment}
                className={
                  selectedColumn.content?.type === ContentType.TEXT && selectedColumn.content.alignment === alignment
                    ? "selected"
                    : ""
                }
                onClick={() => onAlignmentChange(alignment)}
              >
                {getAlignmentIcon(alignment)}
              </button>
            )
          )}
        </div>
      </div>
      <div className="textarea-field">
        <textarea
          rows={8}
          placeholder="Enter text"
          value={textContent}
          onChange={(e) => onTextChange(e.target.value)}
        />
      </div>
    </div>
  );
};
