"use client";

import { useMemo, useState } from "react";
import { ActivityTimeline } from "@/components/calls/activity-timeline";
import { CallQueue } from "@/components/calls/call-queue";
import { CallFlowModal } from "@/components/calls/call-flow-modal";
import { CompanyDetails } from "@/components/calls/company-details";
import { callAccounts } from "@/components/calls/mock-data";

export function CallsWorkspace() {
  const [selectedId, setSelectedId] = useState(callAccounts[0].id);
  const [query, setQuery] = useState("");
  const [notesByAccount, setNotesByAccount] = useState<Record<string, string>>(() =>
    Object.fromEntries(callAccounts.map((account) => [account.id, account.notes])),
  );
  const [followUps, setFollowUps] = useState<Record<string, string>>(() =>
    Object.fromEntries(callAccounts.map((account) => [account.id, account.nextFollowUp])),
  );
  const [savedAccountId, setSavedAccountId] = useState<string | null>(null);
  const [callFlowOpen, setCallFlowOpen] = useState(false);

  const filteredAccounts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return callAccounts;

    return callAccounts.filter((account) =>
      [account.company, account.contact, account.status, account.phone].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      ),
    );
  }, [query]);

  const selectedAccount = callAccounts.find((account) => account.id === selectedId) ?? callAccounts[0];

  function selectAccount(id: string) {
    setSelectedId(id);
    setSavedAccountId(null);
  }

  function updateNotes(notes: string) {
    setNotesByAccount((current) => ({ ...current, [selectedAccount.id]: notes }));
    setSavedAccountId(null);
  }

  function updateFollowUp(date: string) {
    setFollowUps((current) => ({ ...current, [selectedAccount.id]: date }));
    setSavedAccountId(null);
  }

  return (
    <>
      <div className="overflow-hidden rounded-[28px] border border-black/[0.05] bg-white shadow-[0_22px_65px_rgba(40,45,55,0.06)] xl:h-[calc(100vh-5rem)] xl:min-h-[760px]">
        <div className="grid min-h-full xl:grid-cols-[320px_minmax(380px,1fr)_280px]">
          <div className="border-b border-black/[0.05] xl:border-b-0 xl:border-r">
            <CallQueue
              accounts={filteredAccounts}
              selectedId={selectedAccount.id}
              query={query}
              onQueryChange={setQuery}
              onSelect={selectAccount}
            />
          </div>
          <CompanyDetails
            key={selectedAccount.id}
            account={selectedAccount}
            notes={notesByAccount[selectedAccount.id]}
            nextFollowUp={followUps[selectedAccount.id]}
            saved={savedAccountId === selectedAccount.id}
            onCall={() => setCallFlowOpen(true)}
            onNotesChange={updateNotes}
            onFollowUpChange={updateFollowUp}
            onSave={() => setSavedAccountId(selectedAccount.id)}
          />
          <div className="border-t border-black/[0.05] xl:border-l xl:border-t-0">
            <ActivityTimeline activities={selectedAccount.activities} />
          </div>
        </div>
      </div>
      <CallFlowModal
        open={callFlowOpen}
        account={selectedAccount}
        onClose={() => setCallFlowOpen(false)}
      />
    </>
  );
}
