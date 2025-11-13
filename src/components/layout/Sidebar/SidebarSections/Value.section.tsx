import { flowNavStyles } from "@/src/shared/themes/nav.theme";
import { inputStyles } from "@/src/shared/themes/input.theme";

interface Props {
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function ValueSection({ value, onChange }: Props) {
  return (
    <div className={flowNavStyles.default.inputWrapper}>
      <label>Value:</label>
      <input
        className={inputStyles.default.input}
        placeholder="label name"
        type="number"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
