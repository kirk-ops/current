"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Phone,
  X,
} from "lucide-react";
import type { CallAccount } from "@/components/calls/types";

type CallStep = 1 | 2 | 3 | "success";
type Outcome = "Connected" | "Left Voicemail" | "No Answer";
type Result = "Interested" | "Follow Up" | "Sent Pricing" | "Appointment" | "Closed";
type FollowUp = "Tomorrow" | "3 Days" | "1 Week" | "Custom Date";

const outcomes: Outcome[] = ["Connected", "Left Voicemail", "No Answer"];
const results: Result[] = ["Interested", "Follow Up", "Sent Pricing", "Appointment", "Closed"];
const followUps: FollowUp[] = ["Tomorrow", "3 Days", "1 Week", "Custom Date"];

type CallFlowModalProps = {
  open: boolean;
  account: CallAccount;
  onClose: () => void;
};

type OptionButtonProps = {
  label: string;
  selected: boolean;
  onSelect: () => void;
};

function OptionButton({ label, selected, onSelect }: OptionButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex min-h-14 w-full items-center justify-between rounded-[18px] border px-5 text-left text-[15px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2482df] ${
        selected
          ? "border-[#8fc0ee] bg-[#eff7ff] text-[#1769b3] shadow-[0_1px_3px_rgba(27,104,175,0.08)]"
          : "border-black/[0.06] bg-[#fafaf9] text-[#3c3e42] hover:border-black/[0.09] hover:bg-[#f6f6f4]"
      }`}
    >
      {label}
      <span
        className={`flex size-6 shrink-0 items-center justify-center rounded-full transition-colors ${
          selected ? "bg-[#2482df] text-white" : "border border-black/[0.1] bg-white text-transparent"
        }`}
        aria-hidden="true"
      >
        <Check className="size-3.5" strokeWidth={2.5} />
      </span>
    </button>
  );
}

export function CallFlowModal({ open, account, onClose }: CallFlowModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stepContentRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<CallStep>(1);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [followUp, setFollowUp] = useState<FollowUp | null>(null);
  const [customDate, setCustomDate] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => {
      const focusTarget = stepContentRef.current?.querySelector<HTMLElement>(
        "button:not(:disabled), input:not(:disabled)",
      );
      focusTarget?.focus();
    });

    return () => cancelAnimationFrame(frame);
  }, [open, step]);

  function goBack() {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  }

  function closeFlow() {
    setStep(1);
    setOutcome(null);
    setResult(null);
    setFollowUp(null);
    setCustomDate("");
    onClose();
  }

  const canContinue =
    (step === 1 && outcome !== null) ||
    (step === 2 && result !== null) ||
    (step === 3 && followUp !== null && (followUp !== "Custom Date" || customDate.length > 0));

  function continueFlow() {
    if (!canContinue) return;
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
    else if (step === 3) setStep("success");
  }

  const numericStep = step === "success" ? 3 : step;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="call-flow-title"
      onCancel={(event) => {
        event.preventDefault();
        closeFlow();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeFlow();
      }}
      className="call-flow-dialog m-auto max-h-[calc(100vh-2rem)] w-[min(560px,calc(100vw-2rem))] overflow-y-auto rounded-[30px] border border-black/[0.07] bg-white p-0 text-[#1d1d1f] shadow-[0_28px_90px_rgba(25,30,40,0.2)] backdrop:bg-black/20 backdrop:backdrop-blur-[6px]"
    >
      <div className="min-h-[610px] p-7 sm:p-9">
        <header className="flex items-start justify-between gap-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#edf6ff] text-[#2279ca]">
              <Phone className="size-5" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#95979b]">Call flow</p>
              <p className="mt-1 truncate text-[14px] font-semibold text-[#35373a]">{account.company}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeFlow}
            aria-label="Close call flow"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f5f5f3] text-[#707277] transition-colors hover:bg-[#ededeb] hover:text-[#383a3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2482df]"
          >
            <X className="size-[18px]" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </header>

        {step !== "success" ? (
          <div className="mt-8 flex items-center gap-2" aria-label={`Step ${numericStep} of 3`}>
            {[1, 2, 3].map((item) => (
              <span
                key={item}
                className={`h-1.5 flex-1 rounded-full transition-colors ${item <= numericStep ? "bg-[#3089dc]" : "bg-[#e8e8e6]"}`}
              />
            ))}
          </div>
        ) : null}

        <div key={step} ref={stepContentRef} className="call-flow-step mt-9">
          {step === 1 ? (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8c8f93]">Step 1 of 3</p>
              <h2 id="call-flow-title" className="mt-2 text-[32px] font-semibold tracking-[-0.045em] text-[#1e1f21]">How did the call go?</h2>
              <p className="mt-2 text-[14px] leading-6 text-[#77797d]">Choose the outcome of your conversation with {account.contact}.</p>
              <div className="mt-7 space-y-3">
                {outcomes.map((item) => (
                  <OptionButton key={item} label={item} selected={outcome === item} onSelect={() => setOutcome(item)} />
                ))}
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8c8f93]">Step 2 of 3</p>
              <h2 id="call-flow-title" className="mt-2 text-[32px] font-semibold tracking-[-0.045em] text-[#1e1f21]">What was the result?</h2>
              <p className="mt-2 text-[14px] leading-6 text-[#77797d]">Capture the clearest signal from the call.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {results.map((item) => (
                  <OptionButton key={item} label={item} selected={result === item} onSelect={() => setResult(item)} />
                ))}
              </div>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8c8f93]">Step 3 of 3</p>
              <h2 id="call-flow-title" className="mt-2 text-[32px] font-semibold tracking-[-0.045em] text-[#1e1f21]">When should you follow up?</h2>
              <p className="mt-2 text-[14px] leading-6 text-[#77797d]">Keep the next action moving without losing momentum.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {followUps.map((item) => (
                  <OptionButton key={item} label={item} selected={followUp === item} onSelect={() => setFollowUp(item)} />
                ))}
              </div>
              {followUp === "Custom Date" ? (
                <label className="mt-4 block rounded-[18px] bg-[#f7f7f5] p-4">
                  <span className="flex items-center gap-2 text-[12px] font-semibold text-[#55585d]">
                    <CalendarDays className="size-4 text-[#85888c]" strokeWidth={1.8} aria-hidden="true" />
                    Choose a date
                  </span>
                  <input
                    type="date"
                    value={customDate}
                    onChange={(event) => setCustomDate(event.target.value)}
                    className="mt-3 h-12 w-full rounded-xl border border-black/[0.07] bg-white px-4 text-[14px] text-[#3d3f43] outline-none focus:border-[#8fbce8] focus:ring-4 focus:ring-[#dcecff]/60"
                  />
                </label>
              ) : null}
            </>
          ) : null}

          {step === "success" ? (
            <div className="flex min-h-[410px] flex-col items-center justify-center text-center">
              <span className="flex size-20 items-center justify-center rounded-full bg-[#eaf7ef] text-[#2f8a55]">
                <CheckCircle2 className="size-10" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7f9588]">All set</p>
              <h2 id="call-flow-title" className="mt-2 text-[36px] font-semibold tracking-[-0.05em] text-[#1e1f21]">Call logged</h2>
              <p className="mt-3 max-w-sm text-[14px] leading-6 text-[#73767a]">
                Your {result?.toLowerCase()} result for {account.company} is saved in this mock session.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2 text-[11px] font-medium text-[#62676b]">
                <span className="rounded-full bg-[#f4f4f2] px-3 py-1.5">{outcome}</span>
                <span className="rounded-full bg-[#f4f4f2] px-3 py-1.5">{followUp === "Custom Date" ? customDate : followUp}</span>
              </div>
              <button
                type="button"
                onClick={closeFlow}
                className="mt-9 h-13 min-w-40 rounded-full bg-[#2482df] px-8 text-[14px] font-semibold text-white shadow-[0_5px_16px_rgba(25,118,210,0.2)] transition-colors hover:bg-[#1976d2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2482df]"
              >
                Done
              </button>
            </div>
          ) : null}
        </div>

        {step !== "success" ? (
          <footer className="mt-8 flex items-center justify-between gap-4 border-t border-black/[0.055] pt-6">
            {step === 1 ? (
              <span className="text-[11px] text-[#a0a2a6]">Esc to close</span>
            ) : (
              <button
                type="button"
                onClick={goBack}
                className="inline-flex h-12 items-center gap-2 rounded-full px-3 text-[13px] font-semibold text-[#606368] transition-colors hover:bg-[#f5f5f3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2482df]"
              >
                <ArrowLeft className="size-4" strokeWidth={1.9} aria-hidden="true" />
                Back
              </button>
            )}
            <button
              type="button"
              disabled={!canContinue}
              onClick={continueFlow}
              className="inline-flex h-13 min-w-36 items-center justify-center gap-2 rounded-full bg-[#2482df] px-7 text-[14px] font-semibold text-white shadow-[0_5px_16px_rgba(25,118,210,0.18)] transition-all hover:bg-[#1976d2] disabled:cursor-not-allowed disabled:bg-[#d8dadd] disabled:text-[#92959a] disabled:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2482df]"
            >
              {step === 3 ? "Complete call" : "Continue"}
              <ChevronRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </footer>
        ) : null}
      </div>
    </dialog>
  );
}
