import { FC } from "react";
import { ContentType, TContentType } from "../../../types/editor";
import { Icons } from "../../icons";

export interface ColumnSectionProps {
  contentType: TContentType;
  onContentTypeChange: (type: TContentType) => void;
}

export const ColumnSection: FC<ColumnSectionProps> = ({ contentType, onContentTypeChange }) => {
  return (
    <div className="section">
      <div className="section-header">Column</div>
      <div className="button-group-field">
        <label>Contents</label>
        <div className="button-group">
          <button
            type="button"
            className={contentType === ContentType.TEXT ? "selected" : ""}
            onClick={() => onContentTypeChange(ContentType.TEXT)}
          >
            <Icons.Text />
          </button>
          <button
            type="button"
            className={contentType === ContentType.IMAGE ? "selected" : ""}
            onClick={() => onContentTypeChange(ContentType.IMAGE)}
          >
            <Icons.Image />
          </button>
        </div>
      </div>
    </div>
  );
};
