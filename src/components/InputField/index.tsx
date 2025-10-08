import type { InputHTMLAttributes } from "react";
import style from "./style.module.scss";

const InputField = (props: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <div className={style.inputWrapper}>
      <input {...props} className={style.input} />
    </div>
  );
};

export default InputField;
