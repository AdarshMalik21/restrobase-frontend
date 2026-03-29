"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { SiteContent, LeadFormData, SubmitStatus } from "@/app/types/site";

interface ContactProps {
    data: Pick<SiteContent, "address" | "phone" | "hours" | "mapEmbed">;
}

interface ContactInfo {
    label: string;
    value: string;
}

const EMPTY_FORM: LeadFormData = {
    name: "",
    phone: "",
    message: "",
};

export default function Contact({ data }: ContactProps) {
    const [form, setForm] = useState<LeadFormData>(EMPTY_FORM);
    const [status, setStatus] = useState<SubmitStatus>("idle");

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ): void {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();
        setStatus("loading");
        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/leads`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form),
                }
            );
            if (res.ok) {
                setStatus("success");
                setForm(EMPTY_FORM);
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    }

    const isLoading: boolean = status === "loading";

    const contactInfo: ContactInfo[] = [
        { label: "Address", value: data.address },
        { label: "Phone", value: data.phone },
        { label: "Hours", value: data.hours },
    ];

    return (
        <section id="contact" className="py-20">
            <div className="max-w-6xl mx-auto px-6">

                <div className="grid md:grid-cols-2 gap-14">

                    {/* Left: form */}
                    <div>
                        <h2 className="text-3xl font-bold text-[#04030f] mb-8">
                            Get in touch
                        </h2>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder="Your name"
                                    value={form.name}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                    className="border border-[#0a0a0a] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#dd7230] disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    placeholder="Phone number"
                                    value={form.phone}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                    className="border border-[#0a0a0a] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#dd7230] disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                            </div>

                            <textarea
                                name="message"
                                required
                                placeholder="Your message"
                                rows={4}
                                value={form.message}
                                onChange={handleChange}
                                disabled={isLoading}
                                className="border border-[#0a0a0a] rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:border-[#dd7230] disabled:opacity-50 disabled:cursor-not-allowed"
                            />

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-fit bg-[#dd7230] text-[#04030f] px-6 py-3 rounded-lg text-sm font-medium hover:bg-[#854d27] hover:text-[#f4c95d] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isLoading ? "Sending..." : "Send message"}
                            </button>

                            {status === "success" && (
                                <p className="text-sm text-[#854d27]">
                                    Message sent! We will get back to you soon.
                                </p>
                            )}

                            {status === "error" && (
                                <p className="text-sm text-[#dd7230]">
                                    Something went wrong. Please try again.
                                </p>
                            )}

                        </form>
                    </div>

                    {/* Right: info + map */}
                    <div className="flex flex-col gap-6">

                        <div className="flex flex-col gap-3">
                            {contactInfo.map((info) => (
                                <div key={info.label} className="flex flex-col gap-0.5">
                                    <span className="text-xs text-[#854d27] uppercase tracking-wide">
                                        {info.label}
                                    </span>
                                    <span className="text-sm text-[#04030f]">
                                        {info.value}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <iframe
                            src={data.mapEmbed}
                            title="Restaurant location on map"
                            className="w-full h-56 rounded-xl border border-[#e7e393]"
                            loading="lazy"
                            allowFullScreen
                        />

                    </div>

                </div>

            </div>
        </section>
    );
}
