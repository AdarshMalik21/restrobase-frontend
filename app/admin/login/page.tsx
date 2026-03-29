"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin } from "@/lib/api";
import { SubmitStatus } from "@/app/types/site";

interface LoginForm {
    username: string;
    password: string;
}

const EMPTY_FORM: LoginForm = {
    username: "",
    password: "",
};

export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState<LoginForm>(EMPTY_FORM);
    const [status, setStatus] = useState<SubmitStatus>("idle");
    const [errorMessage, setErrorMessage] = useState<string>("");

    function handleChange(e: ChangeEvent<HTMLInputElement>): void {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        try {
            await loginAdmin(form.username, form.password);
            setStatus("success");
            router.push("/admin/dashboard");
        } catch (error) {
            if (error instanceof Error) {
                setErrorMessage(error.message);
            } else {
                setErrorMessage("Something went wrong. Please try again.");
            }
            setStatus("error");
        }
    }

    const isLoading: boolean = status === "loading";

    return (
        <main className="min-h-screen bg-[#f4c95d] flex items-center justify-center px-6">
            <div className="w-full max-w-md bg-[#f4c95d]/90 border border-[#e7e393] rounded-2xl p-8">

                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-[#04030f]">
                        RestroBase
                    </h1>
                    <p className="text-[#854d27] text-sm mt-1">
                        Sign in to your admin panel
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="username"
                            className="text-sm font-medium text-[#854d27]"
                        >
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            name="username"
                            required
                            autoComplete="username"
                            placeholder="Enter your username"
                            value={form.username}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="border border-[#e7e393] bg-[#f4c95d] text-[#04030f] placeholder:text-[#854d27]/70 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#dd7230] disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="password"
                            className="text-sm font-medium text-[#854d27]"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            required
                            autoComplete="current-password"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="border border-[#e7e393] bg-[#f4c95d] text-[#04030f] placeholder:text-[#854d27]/70 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#dd7230] disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>

                    {status === "error" && (
                        <p className="text-sm text-[#dd7230]">
                            {errorMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="mt-2 bg-[#dd7230] text-[#04030f] py-3 rounded-lg text-sm font-medium hover:bg-[#854d27] hover:text-[#f4c95d] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Signing in..." : "Sign in"}
                    </button>

                </form>

            </div>
        </main>
    );
}