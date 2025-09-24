import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { authService } from "../../../lib/services";
import { useNavigate } from "react-router";
import { useAuth } from "~/contexts/AuthContext";

// Validation schema
const phoneSchema = z.object({
  phone: z.string().min(10, "Enter valid phone number"),
});

const otpSchema = z.object({
  otp: z.string().min(5, "Enter valid OTP"),
});

export default function Login() {
  let navigate = useNavigate();
  const { login } = useAuth();

  const [step, setStep] = useState<"phone" | "otp">("phone");

  // phone form
  const phoneForm = useForm<z.infer<typeof phoneSchema>>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: "" },
  });

  // otp form
  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  });

  const mutationSendOtp = useMutation({
    mutationFn: (data: { phone: string }) => {
      return authService.authControllerSendOtpCode(data);
    },
    onSuccess: (res) => {
      setStep("otp");
    },
  });

  const mutationVerifyOtp = useMutation({
    mutationFn: (data: { phone: string; otp: string }) => {
      return authService.authControllerSignIn(data);
    },
    onSuccess: (res) => {
      login(res.data);
      navigate("/profile");
    },
  });

  const sendOtp = (data: z.infer<typeof phoneSchema>) => {
    mutationSendOtp.mutate(data);
  };

  const verifyOtp = (data: z.infer<typeof otpSchema>) => {
    const otp = data.otp;
    const phone = phoneForm.getValues("phone");
    if (!phone) {
      throw Error("phone is required");
    }
    mutationVerifyOtp.mutate({
      phone,
      otp,
    });
  };

  return (
    <>
      {step === "phone" && (
        <Form {...phoneForm}>
          <form
            onSubmit={phoneForm.handleSubmit(sendOtp)}
            className="space-y-4"
          >
            <FormField
              control={phoneForm.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+77012345678" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Send OTP
            </Button>
          </form>
        </Form>
      )}

      {step === "otp" && (
        <Form {...otpForm}>
          <form
            onSubmit={otpForm.handleSubmit(verifyOtp)}
            className="space-y-4"
          >
            <FormField
              control={otpForm.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Enter OTP</FormLabel>
                  <FormControl>
                    <Input placeholder="1234" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Verify OTP
            </Button>
          </form>
        </Form>
      )}
    </>
  );
}
