import { useState } from "react";
import { Checkbox, Field, Label } from "@headlessui/react";

interface IProps {
  labelMsg?: string;
  checkboxClassName?: string;
  labelClassName?: string;
  strokeColor?: string;
  isChecked?: boolean;
  isDisabled?: boolean;
}

const CheckBox = ({
  labelMsg,
  checkboxClassName,
  labelClassName,
  strokeColor,
  isChecked,
  isDisabled = false,
}: IProps) => {
  const [enabled, setEnabled] = useState(false);
  const checked = isChecked ?? enabled;
  return (
    <Field className="flex items-center gap-2 ">
      <Checkbox
        disabled={isDisabled}
        checked={checked}
        onChange={setEnabled}
        className={`group peer block   transition ${checkboxClassName} `}
      >
        <svg
          className={`${strokeColor}  opacity-0 transition group-data-checked:opacity-100 `}
          viewBox="0 0 14 14"
          fill="none"
        >
          <path
            d="M3 8L6 11L11 3.5"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Checkbox>
      <Label className={`text-[#434654]   ${labelClassName}`}>{labelMsg}</Label>
    </Field>
  );
};
export default CheckBox;
