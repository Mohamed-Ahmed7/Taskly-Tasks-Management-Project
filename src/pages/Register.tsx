import { useForm, type SubmitHandler } from "react-hook-form";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { REGISTER_FORM } from "../data";
import axiosInstance from "../config/axios.config";

import type z from "zod";
import { registerSchema } from "../validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import CheckBox from "../components/ui/CheckBox";

// **
type IFormInput = z.infer<typeof registerSchema>;

const RegisterPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // ** Handlers
  const togglePassword = () => setShowPassword((prev) => !prev);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<IFormInput>({ resolver: zodResolver(registerSchema) });
  const passwordValue = watch("password") || "";
  const hasMinLength = passwordValue.length >= 8;

  const hasUpperLowerDigit = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(
    passwordValue,
  );

  const hasSpecialCharacter = /[!@#$%^&*]/.test(passwordValue);
  console.log(hasMinLength, hasUpperLowerDigit, hasSpecialCharacter);
  const onSubmit: SubmitHandler<IFormInput> = async (userData) => {
    const { fullName, jobTitle, email, password } = userData;
    setIsLoading(true);
    try {
      const { status } = await axiosInstance.post("/auth/v1/signup", {
        email,
        password,
        data: {
          name: fullName,
          department: jobTitle,
        },
      });
      if (status === 200) {
        toast.success(
          "You will navigate to the login page after 2 seconds to login.",
          {
            position: "bottom-right",
            duration: 1500,
            style: {
              backgroundColor: "black",
              color: "white",
              width: "fit-content",
            },
          },
        );

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log();
        const errorMsg = error.response?.data?.msg;
        toast.error(errorMsg, {
          position: "bottom-right",
          duration: 1500,
          style: {
            backgroundColor: "black",
            color: "white",
            width: "fit-content",
          },
        });
      }
    } finally {
      setIsLoading(false);
    }
  };
  // **  Renders
  const renderRegisterFormInputs = REGISTER_FORM.map(
    ({ name, label, placeholder, type }) => (
      <div
        key={name}
        className={`flex flex-col ${type === "password" ? "xl:inline-flex xl:w-[calc(50%-8px)] xl:even:mr-4" : ""}`}
      >
        <label
          htmlFor={name}
          className={`${errors[name] ? "text-error" : "text-[#434654]"} text-[11px] font-bold mb-2 ml-2 tracking-[0.55px] `}
        >
          {label}{" "}
          {name === "jobTitle" && (
            <span className="hidden xl:inline-block">(Optional)</span>
          )}
        </label>
        <div className="relative">
          <Input
            placeholder={errors[name] ? errors[name]?.message : placeholder}
            type={
              type === "password" ? (showPassword ? "text" : "password") : type
            }
            {...register(name)}
            id={name}
            className={`w-full xl:rounded-sm ${errors[name] ? "bg-input-error placeholder:text-placeholder-error placeholder:text-sm placeholder:font-semibold" : "bg-surface-highest"}`}
          />
          {name === "password" && (
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#737685]"
              onClick={togglePassword}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          )}
          {name === "fullName" && (
            <span className="text-grey text-[11px] font-normal pl-4">
              3-50 characters, letters only.
            </span>
          )}
        </div>
      </div>
    ),
  );
  console.log(errors["password"]);
  return (
    <main className="min-h-[calc(100vh-80px)] relative bg-background flex justify-start xl:justify-center items-center">
      <div className="w-full max-w-xl mx-auto p-4 mb-15 xl:rounded-lg xl:shadow-lg xl:p-8  ">
        <div className="mb-10 xl:text-center">
          <h1 className="text-[#041B3C] text-[28px] font-semibold font tracking-[-0.8px]">
            Create your workspace
          </h1>
          <p className="text-[#434654] font-normal text-sm leading-[22.75px]">
            <span className="block xl:hidden">
              Join the curated environment for institutional trust and task
              precision.
            </span>
            <span className="hidden xl:block">
              Join the editorial approach to task management.
            </span>
          </p>
        </div>
        <form
          noValidate
          className="space-y-6  xl:border-b  border-grey/15 xl:pb-12 "
          onSubmit={handleSubmit(onSubmit)}
        >
          {renderRegisterFormInputs}
          <div className="space-y-[7.5px] bg-[#E8EDFF] p-4 rounded-lg  bg-green ">
            <CheckBox
              checkboxClassName={`size-5  border-2  ${hasMinLength ? "border-[#004E32]" : "border-[#737685]"}  rounded-full  `}
              labelClassName="text-[11px] font-normal "
              strokeColor="stroke-[#004E32]"
              labelMsg={"At least 8 characters"}
              isDisabled={true}
              isChecked={hasMinLength}
            />
            <CheckBox
              checkboxClassName={`size-5  border-2 ${hasUpperLowerDigit ? "border-[#004E32]" : "border-[#737685]"} rounded-full  `}
              labelClassName="text-[11px] font-normal "
              strokeColor="stroke-[#004E32]"
              labelMsg={"One uppercase, lowercase, and digit"}
              isChecked={hasUpperLowerDigit}
              isDisabled={true}
            />
            <CheckBox
              checkboxClassName={`size-5  border-2 ${hasSpecialCharacter ? "border-[#004E32]" : "border-[#737685]"} rounded-full  `}
              labelClassName="text-[11px] font-normal "
              strokeColor="stroke-[#004E32]"
              labelMsg={"One special character"}
              isChecked={hasSpecialCharacter}
              isDisabled={true}
            />
          </div>
          <Button fullWidth isLoading={isLoading}>
            Create Account
          </Button>
        </form>
        <div className="w-full absolute bottom-8 left-1/2 -translate-x-1/2  xl:static xl:translate-x-0  font-normal text-sm text-[#4F5F7B]  text-center">
          Already have an account?{" "}
          <Link to={"/login"} className="text-[#003D9B] font-semibold">
            Log in
          </Link>
        </div>
      </div>
    </main>
  );
};

export default RegisterPage;
