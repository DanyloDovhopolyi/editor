import { useEffect, useState } from "react";
import { Column, Content, ContentType, TContentType, TextAlignment, TTextAlignment } from "../types/editor";

interface UseContentEditorProps {
  selectedColumn?: Column | null;
  onUpdateColumnContent: (columnId: string, content: Content) => void;
  onUpdateTextAlignment: (columnId: string, alignment: TTextAlignment) => void;
}

export const useContentEditor = ({
  selectedColumn,
  onUpdateColumnContent,
  onUpdateTextAlignment,
}: UseContentEditorProps) => {
  const [textContent, setTextContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [contentType, setContentType] = useState<TContentType>(ContentType.TEXT);

  useEffect(() => {
    if (!selectedColumn?.content) {
      setTextContent("");
      setImageUrl("");
      setContentType(ContentType.TEXT);
      return;
    }

    if (selectedColumn.content.type === ContentType.TEXT) {
      setTextContent(selectedColumn.content.text);
      setContentType(ContentType.TEXT);
      return;
    }

    if (selectedColumn.content.type === ContentType.IMAGE) {
      setImageUrl(selectedColumn.content.url);
      setContentType(ContentType.IMAGE);
    }
  }, [selectedColumn]);

  const handleContentTypeChange = (type: TContentType) => {
    if (!selectedColumn) return;

    setContentType(type);

    if (type === ContentType.TEXT) {
      onUpdateColumnContent(selectedColumn.id, {
        type: ContentType.TEXT,
        text: textContent || "",
        alignment: TextAlignment.LEFT
      });
      return;
    }

    onUpdateColumnContent(selectedColumn.id, { type: ContentType.IMAGE, url: imageUrl || "" });
  };

  const handleTextChange = (text: string) => {
    setTextContent(text);
    if (!selectedColumn || contentType !== ContentType.TEXT) return;

    onUpdateColumnContent(selectedColumn.id, {
      type: ContentType.TEXT,
      text,
      alignment: selectedColumn.content?.type === ContentType.TEXT ? selectedColumn.content.alignment : TextAlignment.LEFT,
    });
  };

  const handleImageUrlChange = (url: string) => {
    setImageUrl(url);
    if (!selectedColumn || contentType !== ContentType.IMAGE) return;

    onUpdateColumnContent(selectedColumn.id, { type: ContentType.IMAGE, url });
  };

  const handleAlignmentChange = (alignment: TTextAlignment) => {
    if (!selectedColumn || selectedColumn.content?.type !== ContentType.TEXT) return;

    onUpdateTextAlignment(selectedColumn.id, alignment);
  };

  return {
    textContent,
    imageUrl,
    contentType,
    handleContentTypeChange,
    handleTextChange,
    handleImageUrlChange,
    handleAlignmentChange,
  };
};
