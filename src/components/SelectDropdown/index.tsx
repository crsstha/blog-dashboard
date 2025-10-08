import { ChevronDown } from "lucide-react";
import style from "./style.module.scss";

import { type SelectHTMLAttributes } from "react";

export interface OptionInterface {
  value: string | number;
  label: string;
}

export interface SelectDropdownProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  options: OptionInterface[];
  placeholder: string;
}

const SelectDropdown = ({
  placeholder,
  options,
  ...props
}: SelectDropdownProps) => {
  return (
    <div className={style.selectWrapper}>
      <select {...props} className={style.select}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className={style.icon} />
    </div>
  );
};

export default SelectDropdown;
