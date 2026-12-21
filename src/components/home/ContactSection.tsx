"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import GhostComplete from "@/components/ui/GhostComplete";

const CONTACT_EMAIL = "hello@thesanjayl.com";
const draft = "Hi Sanjay,\n\nI'm interested in discussing a potential project with you.";

export function ContactSection() {
    const [copied, setCopied] = useState(false);
    const [visitorEmail, setVisitorEmail] = useState("");
    const handleCopyEmail = async () => { try { await navigator.clipboard.writeText(CONTACT_EMAIL); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } };

    return (<section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-10 border-t border-border/80 bg-surface/35"

    >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-16 lg:px-12">

            {/* HEADER */}
            <Reveal>
                <div className="pb-12">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--swiss-accent)]">
                        Not a Call Person.
                    </p>

                    <h2
                        id="contact-heading"
                        className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
                    >
                        Say Hello, Digitally<span className="text-[var(--swiss-accent)]">.</span>
                    </h2>
                </div>
            </Reveal>

            {/* GHOST COMPLETE */}
            <Reveal delay={0.1}>
                <div className="mx-auto w-full max-w-[500px]">
                    <GhostComplete
                        defaultValue={draft}
                        senderEmail={visitorEmail}
                        onSenderEmailChange={setVisitorEmail}
                        suggestions={[
                            draft + " regarding website development.",
                        ]}
                        onSend={async (text, senderEmail) => {
                            const response = await fetch("/api/reply", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json",
                                },
                                body: JSON.stringify({
                                    text,
                                    senderEmail,
                                }),
                            });

                            if (!response.ok) {
                                const data = await response.json().catch(() => null);
                                throw new Error(data?.error || "Failed to send message.");
                            }
                        }}
                        recipient="Sanjay L"
                        placeholder="Write a reply…"
                        background="var(--card)"
                        editorColor="var(--background)"
                        color="var(--foreground)"
                        accent="var(--swiss-accent)"
                        width={500}
                        radius={16}
                        duration={190}
                        maxRows={7}
                        wordByWord={true}
                        disabled={false}
                    />
                </div>
            </Reveal>

            {/* EMAIL */}
            <Reveal delay={0.2}>
                <div className="mx-auto mt-8 flex max-w-[500px] items-center justify-between gap-4 border-t border-border/70 pt-5">
                    <span className="truncate font-mono text-xs text-muted-foreground">
                        {CONTACT_EMAIL}
                    </span>

                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex shrink-0 items-center gap-2 rounded-md px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        {copied ? (
                            <>
                                <Check className="h-3.5 w-3.5 text-emerald-500" />
                                Copied
                            </>
                        ) : (
                            <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy
                            </>
                        )}
                    </button>
                </div>
            </Reveal>

        </div>
    </section>


    );
}