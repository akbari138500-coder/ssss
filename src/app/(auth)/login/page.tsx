"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/stores/authStore";

export default function LoginPage() {
    const [step, setStep] = useState<"phone" | "otp">("phone");
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(0);
    const [error, setError] = useState<string | null>(null);

    const router = useRouter();
    const supabase = createClient();
    const { setUser } = useAuthStore();

    useEffect(() => {
        let interval: any;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!phone || phone.length < 11) {
            setError("لطفاً شماره موبایل معتبر (۱۱ رقم) وارد کنید");
            return;
        }

        setLoading(true);
        // Realistic simulation of Supabase OTP call
        try {
            // In a real app: 
            // const { error } = await supabase.auth.signInWithOtp({ phone: `+98${phone.substring(1)}` })
            await new Promise(r => setTimeout(r, 1500));
            setStep("otp");
            setTimer(120);
        } catch (err) {
            setError("خطا در ارسال کد. لطفاً دوباره تلاش کنید.");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (otp.length < 6) {
            setError("کد تایید باید ۶ رقم باشد");
            return;
        }

        setLoading(true);
        try {
            // In a real app:
            // const { data, error } = await supabase.auth.verifyOtp({ phone: `+98${phone.substring(1)}`, token: otp, type: 'sms' })
            await new Promise(r => setTimeout(r, 2000));

            // Mock success
            setUser({
                id: "mock-user-123",
                phone: phone,
                display_name: "کاربر جدید",
            });

            router.push("/");
        } catch (err) {
            setError("کد وارد شده اشتباه است");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
            {/* Background Decorative Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
                <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[var(--color-accent-primary)]/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-[var(--color-neon-blue)]/10 rounded-full blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                <div className="glass border border-[var(--color-border-accent)] rounded-[var(--radius-2xl)] p-8 shadow-2xl relative overflow-hidden">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 rounded-[var(--radius-xl)] bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-neon-blue)] flex items-center justify-center mx-auto mb-6 shadow-[var(--shadow-glow)]">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <circle cx="12" cy="11" r="3" />
                                <path d="M12 14v4" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-black gradient-text">خوش آمدید</h1>
                        <p className="text-[var(--color-text-muted)] mt-2 font-medium">
                            {step === "phone" ? "برای ورود شماره موبایل خود را وارد کنید" : "کد تایید ارسال شده را وارد کنید"}
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {step === "phone" ? (
                            <motion.form
                                key="phone-form"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                onSubmit={handleSendOTP}
                                className="space-y-6"
                            >
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-[var(--color-text-secondary)] mr-1">
                                        شماره موبایل
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-[var(--color-text-muted)] group-focus-within:text-[var(--color-accent-primary)] transition-colors">
                                            📱
                                        </div>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
                                            placeholder="*******۰۹"
                                            maxLength={11}
                                            dir="ltr"
                                            className="w-full h-12 bg-[var(--color-bg-tertiary)]/50 border border-[var(--color-border)] rounded-[var(--radius-lg)] pr-12 pl-4 text-center text-lg font-bold tracking-[0.2em] focus:outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[var(--shadow-glow)] transition-all placeholder:tracking-normal placeholder:font-medium"
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <p className="text-xs text-red-500 font-bold flex items-center gap-1">
                                        ⚠️ {error}
                                    </p>
                                )}

                                <Button
                                    type="submit"
                                    className="w-full h-12 rounded-[var(--radius-lg)] text-lg font-black shadow-lg"
                                    isLoading={loading}
                                >
                                    دریافت کد تایید
                                </Button>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="otp-form"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                onSubmit={handleVerifyOTP}
                                className="space-y-6"
                            >
                                <div className="space-y-2 text-center">
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-sm font-bold text-[var(--color-text-secondary)]">
                                            کد ۶ رقمی
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setStep("phone")}
                                            className="text-xs text-[var(--color-accent-primary)] hover:underline"
                                        >
                                            تغییر شماره ({phone})
                                        </button>
                                    </div>
                                    <input
                                        type="text"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ""))}
                                        placeholder="− − − − − −"
                                        maxLength={6}
                                        dir="ltr"
                                        className="w-full h-14 bg-[var(--color-bg-tertiary)]/50 border border-[var(--color-border)] rounded-[var(--radius-lg)] text-center text-2xl font-black tracking-[0.5em] focus:outline-none focus:border-[var(--color-neon-blue)] focus:shadow-[var(--shadow-glow)] transition-all placeholder:text-[var(--color-text-muted)]"
                                        autoFocus
                                        disabled={loading}
                                    />
                                </div>

                                {error && (
                                    <p className="text-xs text-red-500 font-bold flex items-center gap-1 justify-center">
                                        ⚠️ {error}
                                    </p>
                                )}

                                <div className="text-center">
                                    {timer > 0 ? (
                                        <p className="text-xs text-[var(--color-text-muted)]">
                                            ارسال مجدد کد تا {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                                        </p>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleSendOTP}
                                            className="text-sm font-bold text-[var(--color-accent-primary)] hover:text-[var(--color-neon-blue)] transition-colors"
                                        >
                                            ارسال مجدد کد
                                        </button>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-12 rounded-[var(--radius-lg)] text-lg font-black premium-gradient"
                                    isLoading={loading}
                                >
                                    تایید و ورود
                                </Button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>

                <p className="text-center text-xs text-[var(--color-text-muted)] mt-8 px-4 leading-relaxed">
                    با ورود به TechPulse، شما تمامی <span className="text-[var(--color-text-primary)] font-bold cursor-pointer underline">شرایط و قوانین</span> و <span className="text-[var(--color-text-primary)] font-bold cursor-pointer underline">سیاست حریم خصوصی</span> ما را می‌پذیرید.
                </p>
            </motion.div>
        </div>
    );
}
