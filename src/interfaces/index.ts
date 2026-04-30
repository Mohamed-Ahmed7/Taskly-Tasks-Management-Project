export interface IRegisterInput {
  name: "fullName" | "email" | "jobTitle" | "password" | "confirmPassword";
  label: string;
  placeholder: string;
  type: string;
 
}

export interface ILoginInput {
  name: "email" | "password";
  label: "EMAIL ADDRESS" | "PASSWORD";
  placeholder: string;
  type: string;
}

export interface IErrorResponse {
  error: {
    details?: {
      errors: {
        msg: string;
      }[];
    };
    msg?: string;
  };
}

