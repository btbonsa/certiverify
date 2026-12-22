"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function VerifyForm() {
  const router = useRouter();
  const [code, setCode] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedCode = code.trim();
    if (!trimmedCode) return;
    router.push(`/verify/${encodeURIComponent(trimmedCode)}`);
  };

  return (
    <form id="verify" onSubmit={handleSubmit} className="flex w-full flex-col gap-2.5 sm:flex-row">
      <Input
        id="verification-code"
        name="code"
        type="text"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder="Enter verification code"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        className="h-12 border-zinc-200 bg-white px-4 text-base shadow-none placeholder:text-zinc-400 focus-visible:border-zinc-950 dark:focus-visible:border-white"
        required
      />
      <Button type="submit" size="lg" className="h-12 rounded-xl px-6 text-base shadow-sm">
        Verify
        <ArrowRight className="ml-2 size-4" aria-hidden="true" />
      </Button>
    </form>
  );
}