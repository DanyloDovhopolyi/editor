import { FC } from "react";

export interface ImageSectionProps {
  imageUrl: string;
  onImageUrlChange: (url: string) => void;
}

export const ImageSection: FC<ImageSectionProps> = ({ imageUrl, onImageUrlChange }) => {
  return (
    <div className="section">
      <div className="section-header">Image</div>
      <div className="text-field">
        <label htmlFor="image-url">URL</label>
        <input id="image-url" type="text" value={imageUrl} onChange={(e) => onImageUrlChange(e.target.value)} />
      </div>
    </div>
  );
};
