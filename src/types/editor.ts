export const ContentType = {
  TEXT: 'text',
  IMAGE: 'image',
} as const;

export type TContentType = typeof ContentType[keyof typeof ContentType];

export const TextAlignment = {
  LEFT: 'left',
  CENTER: 'center',
  RIGHT: 'right',
} as const;

export type TTextAlignment = typeof TextAlignment[keyof typeof TextAlignment];

export interface TextContent {
  type: typeof ContentType.TEXT;
  text: string;
  alignment: TTextAlignment;
}

export interface ImageContent {
  type: typeof ContentType.IMAGE;
  url: string;
}

export type Content = TextContent | ImageContent;

export interface Column {
  id: string;
  content?: Content;
}

export interface Row {
  id: string;
  columns: Column[];
}

export interface EditorData {
  rows: Row[];
}

export const SelectionType = {
  STAGE: 'stage',
  ROW: 'row',
  COLUMN: 'column',
} as const;

export type TSelectionType = typeof SelectionType[keyof typeof SelectionType];

export interface Selection {
  type: TSelectionType;
  id?: string;
}
