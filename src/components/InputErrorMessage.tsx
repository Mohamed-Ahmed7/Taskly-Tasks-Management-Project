interface IProps {
  errorMsg?: string;
}

const InputErrorMessage = ({errorMsg}: IProps) => {
  return errorMsg ? <span className="text-error ms-1 mt-1 text-xs font-semibold">{errorMsg}</span> : null;
};

export default InputErrorMessage;
