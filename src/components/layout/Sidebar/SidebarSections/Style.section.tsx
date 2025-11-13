import { NodesSlice } from "@/src/store/slices/node.slice";
import { useStore } from "@/src/store";
import { inputStyles } from "@/src/shared/themes/input.theme";
import { flowNavStyles } from "@/src/shared/themes/nav.theme";

interface Props {
  color: string;
  id: string;
}

export default function StyleSection({ color, id }: Props) {
  const { updateNodeData } = useStore<NodesSlice>((state: NodesSlice) => state);

  function handleUpdateColor(e: React.ChangeEvent<HTMLInputElement>) {
    updateNodeData(id, { strokeColor: e.target.value });
  }

  return (
    <>
      <header className="font-bold">Style</header>
      <div className={flowNavStyles.default.inputWrapper}>
        <label>Color:</label>
        <input
          className={inputStyles.default.input}
          type="color"
          value={color}
          onChange={(e) => handleUpdateColor(e)}
        />
      </div>
    </>
  );
}
