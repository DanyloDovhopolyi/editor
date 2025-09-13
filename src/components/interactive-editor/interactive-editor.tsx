import { FC } from "react";
import { useEditor } from "../../hooks/useEditor";
import { InteractiveStage } from "../interactive-stage";
import { PropertiesPanel } from "../properties-panel";

export const InteractiveEditor: FC = () => {
  const editor = useEditor();

  return (
    <div className="editor">
      <InteractiveStage data={editor.data} selection={editor.selection} onSelect={editor.setSelection} />
      <PropertiesPanel
        selection={editor.selection}
        selectedRow={editor.getSelectedRow()}
        selectedColumn={editor.getSelectedColumn()}
        onAddRow={editor.addRow}
        onAddColumn={editor.addColumn}
        onUpdateColumnContent={editor.updateColumnContent}
        onUpdateTextAlignment={editor.updateTextAlignment}
      />
    </div>
  );
};
