import { useCallback, useState } from 'react';
import { Column, Content, ContentType, EditorData, Row, Selection, SelectionType, TextAlignment, TTextAlignment } from '../types/editor';
import { generateId } from '../utils';

export const useEditor = () => {
  const [data, setData] = useState<EditorData>(() => {
    const saved = localStorage.getItem('editor-data');
    return saved ? JSON.parse(saved) : { rows: [] };
  });

  const [selection, setSelection] = useState<Selection>({ type: SelectionType.STAGE });

  const saveData = useCallback((newData: EditorData) => {
    setData(newData);
    localStorage.setItem('editor-data', JSON.stringify(newData));
  }, []);

  const addRow = useCallback(() => {
    const newRow: Row = {
      id: generateId(),
      columns: [
        {
          id: generateId(),
          content: {
            type: ContentType.TEXT,
            text: '',
            alignment: TextAlignment.LEFT
          }
        }
      ]
    };

    const newData: EditorData = {
      ...data,
      rows: [...data.rows, newRow]
    };

    saveData(newData);
    setSelection({ type: SelectionType.ROW, id: newRow.id });
  }, [data, saveData]);

  const addColumn = useCallback((rowId: string) => {
    const newColumn: Column = {
      id: generateId(),
      content: {
        type: ContentType.TEXT,
        text: '',
        alignment: TextAlignment.LEFT
      }
    };

    const newData: EditorData = {
      ...data,
      rows: data.rows.map((row: Row) =>
        row.id === rowId
          ? { ...row, columns: [...row.columns, newColumn] }
          : row
      )
    };

    saveData(newData);
    setSelection({ type: SelectionType.COLUMN, id: newColumn.id });
  }, [data, saveData]);

  const updateColumnContent = useCallback((columnId: string, content: Content) => {
    const newData: EditorData = {
      ...data,
      rows: data.rows.map((row: Row) => ({
        ...row,
        columns: row.columns.map((column: Column) =>
          column.id === columnId ? { ...column, content } : column
        )
      }))
    };

    saveData(newData);
  }, [data, saveData]);

  const updateTextAlignment = useCallback((columnId: string, alignment: TTextAlignment) => {
    const newData: EditorData = {
      ...data,
      rows: data.rows.map((row: Row) => ({
        ...row,
        columns: row.columns.map((column: Column) =>
          column.id === columnId && column.content?.type === ContentType.TEXT
            ? { ...column, content: { ...column.content, alignment } }
            : column
        )
      }))
    };

    saveData(newData);
  }, [data, saveData]);

  const getSelectedRow = useCallback((): Row | null => {
    if (selection.type === SelectionType.ROW && selection.id) {
      return data.rows.find((row: Row) => row.id === selection.id) || null;
    }
    return null;
  }, [data.rows, selection]);

  const getSelectedColumn = useCallback((): Column | null => {
    if (selection.type === SelectionType.COLUMN && selection.id) {
      for (const row of data.rows) {
        const column = row.columns.find((col: Column) => col.id === selection.id);
        if (column) return column;
      }
    }
    return null;
  }, [data.rows, selection]);


  return {
    data,
    selection,
    setSelection,
    addRow,
    addColumn,
    updateColumnContent,
    updateTextAlignment,
    getSelectedRow,
    getSelectedColumn
  };
};
