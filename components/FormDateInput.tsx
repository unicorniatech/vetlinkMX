import { FormInput } from "./FormInput";

type Props = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
};

export function FormDateInput({ label, value, onChangeText, error }: Props) {
  return (
    <FormInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      placeholder="AAAA-MM-DD"
      error={error}
    />
  );
}
