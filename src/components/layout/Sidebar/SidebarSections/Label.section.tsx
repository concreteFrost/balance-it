import { flowNavStyles } from "@/src/shared/themes/nav.theme";
import { inputStyles } from "@/src/shared/themes/input.theme";

interface Props {
  label: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function LabelSection({ label, onChange }: Props) {
  return (
    <div className={flowNavStyles.default.inputWrapper}>
      <label>Label:</label>
      <input
        className={inputStyles.default.input}
        placeholder="label name"
        type="text"
        value={label}
        onChange={onChange}
      />
    </div>
  );
}
