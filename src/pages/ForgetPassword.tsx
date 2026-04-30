import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useForm, type SubmitHandler } from "react-hook-form";
import { loginSchema } from "../validation";
import { LOGIN_FORM } from "../data";
import { Link, useNavigate } from "react-router";
import type z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Salad,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useState, type MouseEvent } from "react";
import axiosInstance from "../config/axios.config";
import CheckBox from "../components/ui/CheckBox";
type ILoginInputs = z.infer<typeof loginSchema>;

const ForgetPasswordPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginInputs>({ resolver: zodResolver(loginSchema) });

  // ** Handlers
  const togglePassword = () => setShowPassword((prev) => !prev);

  const onSubmit: SubmitHandler<ILoginInputs> = async (userData) => {
    setIsLoading(true);
    try {
      const { status, data } = await axiosInstance.post(
        "/auth/v1/token?grant_type=password",
        userData,
      );
      console.log(data);
      if (status === 200) {
        toast.success(
          "You will navigate to the dashboard  after 2 seconds to login.",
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

        // setTimeout(() => {
        //   navigate("/login");
        // }, 2000);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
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
  // ** Renders
  const renderLoginInputs = LOGIN_FORM.map(
    ({ name, placeholder, type, label }, idx) => (
      <div key={idx} className="flex flex-col ">
        <div className="flex justify-between items-baseline px-2">
          <label
            htmlFor={name}
            className={`${errors[name] ? "text-error" : "text-[#434654]"} text-[11px] font-bold mb-2 `}
          >
            {label}
          </label>
          {name === "password" && (
            <Link
              to="/forget-password"
              className="xl:hidden text-primary text-[11px] font-bold"
            >
              Forgot?
            </Link>
          )}
        </div>
        <div className="relative">
          <Input
            placeholder={errors[name] ? errors[name]?.message : placeholder}
            type={
              type === "password" ? (showPassword ? "text" : "password") : type
            }
            {...register(name)}
            className={`w-full xl:rounded-xs ${errors[name] ? "bg-input-error placeholder:text-placeholder-error placeholder:text-sm placeholder:font-semibold" : "bg-surface-highest"}`}
          />
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#737685]"
            onClick={type === "password" ? togglePassword : undefined}
          >
            {name === "email" ? (
              <Mail size={20} className="xl:hidden" />
            ) : name === "password" ? (
              <>
                <LockKeyhole size={20} className="xl:hidden" />
                {showPassword ? (
                  <EyeOff size={20} className="hidden xl:block" />
                ) : (
                  <Eye size={20} className="hidden xl:block" />
                )}
              </>
            ) : null}
          </button>
        </div>
      </div>
    ),
  );

  return (
    <main className="min-h-[calc(100vh-80px)] bg-background flex justify-center items-center">
      <div className="w-full max-w-xl p-4 xl:bg-white xl:rounded-lg xl:shadow-lg xl:p-8">
        <div className="mb-10 text-center">
          <h1 className="text-[#041B3C] text-3xl  font-semibold mb-5 tracking-[-0.75x]">
            Welcome Back
          </h1>
          <p className="text-[#4F5F7B] text-sm font-normal  leading-[22.75px]">
            Please enter your details to access your workspace
          </p>
        </div>
        <form
          noValidate
          className="space-y-4 xl:space-y-6  xl:border-b border-grey/15 xl:pb-8"
          onSubmit={handleSubmit(onSubmit)}
        >
          {renderLoginInputs}
          <div className="flex justify-between items-center">
            <CheckBox
              labelMsg="Remember Me"
              checkboxClassName="size-5 rounded-sm border-2 border-grey data-checked:bg-surface-highest "
              labelClassName="text-sm font-medium peer-data-checked:text-primary"
              strokeColor="stroke-black"
            />
            <Link
              to="/forget-password"
              className="hidden xl:block text-primary text-sm font-medium"
            >
              Forgot Password?
            </Link>
          </div>
          <Button fullWidth isLoading={isLoading}>
            Sign In <ArrowRight size={14} />
          </Button>
        </form>
        <div className="w-full absolute bottom-8 left-1/2 -translate-x-1/2  xl:static xl:translate-x-0  font-normal text-sm text-[#4F5F7B]  text-center">
          Don't have an account?{" "}
          <Link to={"/register"} className="text-[#003D9B] font-semibold">
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  );
};


export default ForgetPasswordPage;
