import { flowNavStyles } from "@/src/shared/themes/nav.theme";
import { FunctionType } from "@/src/shared/enums/flow.enums";

interface Props {
  handleChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  value: FunctionType;
}
export default function EdgeTypeSection({ handleChange, value }: Props) {
  return (
    <div className={flowNavStyles.default.inputWrapper}>
      <label>Type:</label>
      <select defaultValue={value} onChange={handleChange}>
        <option value={FunctionType.Number}>number</option>
        <option value={FunctionType.Chance}>chance</option>
        <option value={FunctionType.Dice}>dice</option>
        <option value={FunctionType.Condition}>condition</option>
        <option value={FunctionType.Formuls}>formula</option>
      </select>
    </div>
  );
}
