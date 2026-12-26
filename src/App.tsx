/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { PenLine } from 'lucide-react';
import {
  ExtraStopPlan,
  InviteConfig,
  SavedDatePlan,
  buildShareUrl,
  readInviteFromUrl,
} from './data/dateOptions';
import { CustomizeSheet } from './components/CustomizeSheet';
import { DatePlanner } from './components/DatePlanner';
import { DateTicket } from './components/DateTicket';
import { ExtraStopStep } from './components/ExtraStopStep';
import { HeartBurst } from './components/HeartBurst';
import { InviteScreen } from './components/InviteScreen';

type AppStep = 'invite' | 'plan' | 'extra' | 'ticket';

const STORAGE_KEY = 'hen-ho-date-plan-v1';

function loadSavedPlan(): SavedDatePlan | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedDatePlan;
    if (parsed && parsed.activityId && parsed.dateIso && parsed.timeValue) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function persistPlan(plan: SavedDatePlan) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  } catch {
    // Ignore storage quota errors cleanly.
  }
}

export default function App() {
  const [config, setConfig] = useState<InviteConfig>(() => readInviteFromUrl());
  const [savedPlan, setSavedPlan] = useState<SavedDatePlan | null>(() =>
    loadSavedPlan()
  );
  const [draftPlan, setDraftPlan] = useState<SavedDatePlan | null>(null);
  const [step, setStep] = useState<AppStep>('invite');
  const [bursting, setBursting] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  useEffect(() => {
    document.title = `Gửi ${config.recipient} — Đi chơi với anh nha?`;
  }, [config.recipient]);

  const handleAccept = () => {
    setBursting(true);
    setStep('plan');
  };

  const handleConfirmFirstStop = (plan: SavedDatePlan) => {
    setDraftPlan(plan);
    setStep('extra');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishSingle = () => {
    const base = draftPlan ?? savedPlan;
    if (!base) return;
    const finalPlan: SavedDatePlan = {
      ...base,
      secondStop: undefined,
      confirmedAt: new Date().toISOString(),
    };
    setSavedPlan(finalPlan);
    setDraftPlan(finalPlan);
    persistPlan(finalPlan);
    setBursting(true);
    setStep('ticket');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishWithExtra = (secondStop: ExtraStopPlan) => {
    const base = draftPlan ?? savedPlan;
    if (!base) return;
    const finalPlan: SavedDatePlan = {
      ...base,
      secondStop,
      confirmedAt: new Date().toISOString(),
    };
    setSavedPlan(finalPlan);
    setDraftPlan(finalPlan);
    persistPlan(finalPlan);
    setBursting(true);
    setStep('ticket');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveConfig = (next: InviteConfig) => {
    setConfig(next);
    const nextUrl = buildShareUrl(next);
    if (nextUrl) {
      window.history.replaceState({}, '', nextUrl);
    }
  };

  return (
    <div className="min-h-[100dvh] canvas-blush flex flex-col">
      <HeartBurst active={bursting} onComplete={() => setBursting(false)} />

      {/* Compact single-row mobile-friendly top bar */}
      <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-4 bg-[#FFF7F9]/80 backdrop-blur-md border-b border-[#F5DCE5]/70">
        <button
          type="button"
          onClick={() => setStep('invite')}
          className="font-display-soft text-lg font-semibold text-[#421B2A] tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
        >
          Hẹn hò nhỏ
        </button>

        <div className="flex items-center gap-3 shrink-0">
          {savedPlan && step === 'invite' && (
            <button
              type="button"
              onClick={() => setStep('ticket')}
              className="min-h-[40px] px-3 text-sm font-medium text-[#B32856] hover:text-[#421B2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Xem vé cũ
            </button>
          )}
          <button
            type="button"
            onClick={() => setCustomizeOpen(true)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-white/90 hover:bg-[#FFF0F4] border border-[#F3D1DC] text-xs sm:text-sm font-medium text-[#421B2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PenLine className="w-3.5 h-3.5 text-[#E84B7F]" />
            <span>Tùy chỉnh</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full px-4 sm:px-6 py-6 sm:py-10 flex items-center justify-center">
        {step === 'invite' && (
          <InviteScreen config={config} onAccept={handleAccept} />
        )}

        {step === 'plan' && (
          <DatePlanner
            config={config}
            initialPlan={draftPlan ?? savedPlan}
            onConfirm={handleConfirmFirstStop}
            onBack={() => setStep('invite')}
          />
        )}

        {step === 'extra' && (draftPlan ?? savedPlan) && (
          <ExtraStopStep
            config={config}
            firstPlan={(draftPlan ?? savedPlan)!}
            onFinishSingle={handleFinishSingle}
            onFinishWithExtra={handleFinishWithExtra}
            onBack={() => setStep('plan')}
          />
        )}

        {step === 'ticket' && savedPlan && (
          <DateTicket
            config={config}
            plan={savedPlan}
            onEditPlan={() => {
              setDraftPlan(savedPlan);
              setStep('plan');
            }}
            onReplayInvite={() => setStep('invite')}
          />
        )}
      </main>

      {step !== 'plan' && (
        <footer className="py-5 px-4 text-center text-xs text-[#9C6B7C]">
          <span>Một lời mời nhỏ dành riêng cho {config.recipient}</span>
        </footer>
      )}

      <CustomizeSheet
        open={customizeOpen}
        config={config}
        onClose={() => setCustomizeOpen(false)}
        onSave={handleSaveConfig}
      />
    </div>
  );
}
