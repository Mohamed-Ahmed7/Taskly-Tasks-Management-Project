import type { ILoginInput, IRegisterInput } from "../interfaces";

export const REGISTER_FORM: IRegisterInput[] = [
  {
    name: "fullName",
    label: "FULL NAME",
    placeholder: "Enter your full name",
    type: "text",
  },
  {
    name: "email",
    label: "EMAIL",
    placeholder: "yourname@company.com",
    type: "email",
  },
  {
    name: "jobTitle",
    label: "JOB TITLE",
    placeholder: "e.g. Project Manager",
    type: "text",
  },
  {
    name: "password",
    label: "PASSWORD",
    placeholder: "Password",
    type: "password",
  },
  {
    name: "confirmPassword",
    label: "CONFIRM PASSWORD ",
    placeholder: "Repeat your password",
    type: "password",
  },
];

export const LOGIN_FORM: ILoginInput[] = [
  {
    name: "email",
    label: "EMAIL ADDRESS",
    placeholder: "Enter your email",
    type: "email",
  },
  {
    name: "password",
    label: "PASSWORD",
    placeholder: "Enter your password",
    type: "password",
  },
];


