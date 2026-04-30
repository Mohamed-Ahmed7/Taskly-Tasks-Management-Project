import { forwardRef, type InputHTMLAttributes, type Ref } from "react";

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  className?:string
}

const Input = forwardRef(({className, ...rest }: IProps, ref: Ref<HTMLInputElement>) => {
  return (
    <input
      ref={ref}
      className={`bg-[#D7E2FF] py-4.5 px-4 rounded-lg outline-hidden ${className}`}
      {...rest}
    />
  ); 
});

export default Input;
