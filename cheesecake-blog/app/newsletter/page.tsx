"use client";

import { useState } from "react";

export default function Newsletter() {
    const [submitted, setSubmitted] = useState(false);
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
            setEmail("");
        }
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center px-6">
            <div className="max-w-2xl w-full text-center">
                {submitted ? (
                    <div className="space-y-6 animate-in fade-in duration-1000">
                        <h1 className="font-playfair text-5xl md:text-6xl text-gold italic mb-6">Welcome to the Cult</h1>
                        <p className="font-lato text-xl text-text/80 font-light">
                            Your initiation is complete. Check your inbox for the first dispatch.
                        </p>
                        <button
                            onClick={() => setSubmitted(false)}
                            className="mt-10 font-lato uppercase tracking-[0.2em] text-xs px-10 py-5 border border-white/20 text-text hover:border-gold hover:text-gold transition-all duration-300 rounded-sm inline-block"
                        >
                            Back to the Void
                        </button>
                    </div>
                ) : (
                    <div className="animate-in fade-in zoom-in-95 duration-500">
                        <h1 className="font-playfair text-6xl text-text mb-6">Join The Cult</h1>

                        <p className="font-lato text-lg text-text/70 mb-16 font-light">
                            No spam. Just recipes, techniques, and the occasional essay on the philosophy of graham crackers straight to your inbox.
                        </p>

                        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 w-full max-w-lg mx-auto">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="YOUR EMAIL ADDRESS"
                                className="flex-grow bg-transparent border-b border-white/30 px-4 py-4 font-lato text-xs tracking-[0.2em] focus:outline-none focus:border-gold text-text transition-colors"
                                required
                            />
                            <button
                                type="submit"
                                className="px-8 py-4 bg-gold text-background font-lato uppercase tracking-[0.2em] text-xs hover:bg-[#b0935d] transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>

                        <p className="mt-10 font-lato text-xs text-text/40 tracking-[0.1em] uppercase">
                            Unsubscribe anytime. We understand.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
