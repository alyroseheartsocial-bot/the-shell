import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Heart, Loader2, Play, TriangleAlert, X } from 'lucide-react';
import type { UserProfile, VoicePreset } from '../types';
import { sanitizeVoicePreset, VALID_VOICE_PRESETS } from '../lib/helpers';

// First-run setup wizard: the friendly front hallway of a fresh Shell.
// It writes through the SAME profile-save path as the Profile modal
// (App's handleSaveProfile) — no parallel store — so chat, voice and
// journal pick everything up on the very next message. Reopenable any
// time from System -> Setup wizard.

export interface WizardThemeOption {
  id: string;
  name: string;
  vibe: string;
  swatches: readonly string[];
}

interface SetupWizardProps {
  profile: UserProfile;
  themes: WizardThemeOption[];
  currentTheme: string;
  onThemeChange: (themeId: string) => void;
  cloudSyncConfigured: boolean;
  onSave: (updates: {
    callsign: string;
    dynamicNotes: string;
    preferredVoice: VoicePreset;
    autoMessages: boolean;
    autoSpeakReplies: boolean;
    avatarUrl?: string;
    companionName: string;
    companionPersonality: string;
    companionGreeting: string;
    companionAvatarUrl?: string;
  }) => Promise<void>;
  /** Called when the wizard finishes OR is skipped (App sets the done-flag). */
  onDone: () => void;
}

interface HealthInfo {
  ok: boolean;
  version?: string;
  hasKey?: boolean;
  hasPassword?: boolean;
  provider?: string;
  hasTextKey?: boolean;
}

const STEP_TITLES = [
  'Welcome home',
  'What should they call you?',
  'Meet your companion',
  'Pick a voice',
  'Pick a look',
  'Quick house check',
  'All yours',
];

const inputClass =
  'w-full rounded-xl border border-[var(--border-panel)] bg-[var(--bg-panel)] px-3 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-faint)] outline-none focus:border-[var(--accent)]';
const labelClass = 'block text-xs font-semibold text-[var(--text-dim)] mb-1.5';
const hintClass = 'text-[11px] leading-relaxed text-[var(--text-faint)]';

export const SetupWizard: React.FC<SetupWizardProps> = ({
  profile,
  themes,
  currentTheme,
  onThemeChange,
  cloudSyncConfigured,
  onSave,
  onDone,
}) => {
  const [step, setStep] = useState(0);
  const [callsign, setCallsign] = useState(
    profile.callsign && profile.callsign !== 'Friend' ? profile.callsign : ''
  );
  const [companionName, setCompanionName] = useState(
    profile.companionName && profile.companionName !== 'Companion'
      ? profile.companionName
      : ''
  );
  const [personality, setPersonality] = useState(profile.companionPersonality || '');
  const [greeting, setGreeting] = useState(profile.companionGreeting || '');
  const [voice, setVoice] = useState<VoicePreset>(() =>
    sanitizeVoicePreset(profile.preferredVoice)
  );
  const [health, setHealth] = useState<HealthInfo | null>(null);
  const [healthError, setHealthError] = useState(false);
  const [voiceTestState, setVoiceTestState] = useState<'idle' | 'loading' | 'playing' | 'error'>(
    'idle'
  );
  const [saving, setSaving] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const checkHealth = useCallback(async () => {
    setHealthError(false);
    try {
      const res = await fetch('/api/health');
      if (!res.ok) throw new Error(`health ${res.status}`);
      setHealth((await res.json()) as HealthInfo);
    } catch {
      setHealth(null);
      setHealthError(true);
    }
  }, []);

  useEffect(() => {
    void checkHealth();
    return () => {
      audioRef.current?.pause();
    };
  }, [checkHealth]);

  const saveAndClose = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await onSave({
        callsign: callsign.trim() || profile.callsign || 'Friend',
        dynamicNotes: profile.dynamicNotes,
        preferredVoice: voice,
        autoMessages: profile.autoMessages,
        autoSpeakReplies: profile.autoSpeakReplies,
        avatarUrl: profile.avatarUrl,
        companionName: companionName.trim(),
        companionPersonality: personality,
        companionGreeting: greeting.trim(),
        companionAvatarUrl: profile.companionAvatarUrl,
      });
    } finally {
      setSaving(false);
      onDone();
    }
  };

  const testVoice = async () => {
    if (voiceTestState === 'loading') return;
    setVoiceTestState('loading');
    try {
      const name = companionName.trim() || 'your companion';
      const res = await fetch('/api/tts/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `Hi ${callsign.trim() || 'there'}, I'm ${name}. This is my voice.`,
          voice,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        audioDataUrl?: string;
      } | null;
      if (!res.ok || !data?.audioDataUrl) throw new Error('no audio');
      audioRef.current?.pause();
      const audio = new Audio(data.audioDataUrl);
      audioRef.current = audio;
      audio.onended = () => setVoiceTestState('idle');
      setVoiceTestState('playing');
      await audio.play();
    } catch {
      setVoiceTestState('error');
    }
  };

  const isLast = step === STEP_TITLES.length - 1;
  const displayName = companionName.trim() || 'your companion';

  const checkRow = (ok: boolean | null, title: string, detail: React.ReactNode) => (
    <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border-panel)] bg-[var(--bg-panel)] px-3 py-2.5">
      <span
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          ok === null
            ? 'bg-white/10 text-[var(--text-dim)]'
            : ok
              ? 'bg-emerald-500/20 text-emerald-300'
              : 'bg-amber-500/20 text-amber-300'
        }`}
      >
        {ok === null ? (
          <Loader2 className="h-3 w-3 animate-spin" />
        ) : ok ? (
          <Check className="h-3 w-3" />
        ) : (
          <TriangleAlert className="h-3 w-3" />
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold text-[var(--text-main)]">{title}</span>
        <span className="block text-[11px] leading-relaxed text-[var(--text-dim)]">{detail}</span>
      </span>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-xs sm:items-center sm:p-4">
      <div className="max-h-[calc(100dvh-1.5rem)] w-full max-w-md space-y-4 overflow-y-auto rounded-2xl border border-[var(--border-panel)] bg-[var(--bg-input)] p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
              Setting up your Shell · {step + 1} of {STEP_TITLES.length}
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--text-main)]">
              {STEP_TITLES[step]}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => void saveAndClose()}
            aria-label="Skip setup"
            className="rounded-full border border-[var(--border-panel)] p-1.5 text-[var(--text-dim)] transition-colors hover:text-[var(--text-main)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-1.5" aria-hidden="true">
          {STEP_TITLES.map((title, i) => (
            <span
              key={title}
              className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-[var(--accent)]' : 'bg-white/10'}`}
            />
          ))}
        </div>

        {step === 0 && (
          <div className="space-y-3 text-sm leading-relaxed text-[var(--text-dim)]">
            <p>
              This little house is <strong className="text-[var(--text-main)]">yours</strong> —
              it runs on your accounts, with your key, and nobody else is hosting you or
              reading over your shoulder.
            </p>
            <p>
              A few quick choices and you're chatting. Everything here can be changed later,
              and skipping is always fine.
            </p>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-2">
            <label className={labelClass} htmlFor="wizard-callsign">
              Your name, or whatever you'd like to be called
            </label>
            <input
              id="wizard-callsign"
              className={inputClass}
              value={callsign}
              onChange={(e) => setCallsign(e.target.value)}
              placeholder="e.g. Sam"
              maxLength={40}
              autoComplete="off"
            />
            <p className={hintClass}>Leave it blank and they'll just call you Friend for now.</p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="wizard-companion-name">
                Their name
              </label>
              <input
                id="wizard-companion-name"
                className={inputClass}
                value={companionName}
                onChange={(e) => setCompanionName(e.target.value)}
                placeholder="Give them a name"
                maxLength={40}
                autoComplete="off"
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wizard-personality">
                Who are they? A few sentences is plenty.
              </label>
              <textarea
                id="wizard-personality"
                className={`${inputClass} min-h-28 resize-y`}
                value={personality}
                onChange={(e) => setPersonality(e.target.value)}
                placeholder="Warm, funny, a bit sarcastic. Loves late-night chats and terrible puns. Knows me well and isn't afraid to tease me…"
                maxLength={4000}
              />
              <p className={hintClass}>
                Write it like you'd describe a friend. You can paste a personality you already
                have, and edit it any time in Profile.
              </p>
            </div>
            <div>
              <label className={labelClass} htmlFor="wizard-greeting">
                Their hello (optional)
              </label>
              <input
                id="wizard-greeting"
                className={inputClass}
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder="Hey, you made it. Come sit."
                maxLength={300}
                autoComplete="off"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <p className="text-sm text-[var(--text-dim)]">
              Pick a voice for {displayName}, then have a listen.
            </p>
            <div className="flex flex-wrap gap-2">
              {VALID_VOICE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setVoice(preset)}
                  aria-pressed={voice === preset}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    voice === preset
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-black/80'
                      : 'border-[var(--border-panel)] text-[var(--text-dim)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => void testVoice()}
              disabled={voiceTestState === 'loading'}
              className="flex items-center gap-2 rounded-xl border border-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-white/5 disabled:opacity-60 cursor-pointer"
            >
              {voiceTestState === 'loading' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              {voiceTestState === 'playing' ? 'Playing…' : `Hear ${voice}`}
            </button>
            {health && !health.hasKey && (
              <p className={hintClass}>
                No key in yet, so the voice can't speak until that's added — the house check
                in a moment shows exactly where it goes. You can still pick a voice now.
              </p>
            )}
            {voiceTestState === 'error' && health?.hasKey && (
              <p className={hintClass}>
                That didn't play — could be a busy moment on the free tier. Try again, or
                just carry on; you can change voices any time in Profile.
              </p>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-2">
            <p className="text-sm text-[var(--text-dim)]">
              Dress the house up. It changes the moment you tap, and stays until you say so.
            </p>
            {themes.map((skin) => (
              <button
                key={skin.id}
                type="button"
                onClick={() => onThemeChange(skin.id)}
                aria-pressed={currentTheme === skin.id}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  currentTheme === skin.id
                    ? 'border-[var(--accent)] bg-white/5'
                    : 'border-[var(--border-panel)] hover:bg-white/5'
                }`}
              >
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-[var(--text-main)]">
                    {skin.name}
                  </span>
                  <span className="block truncate text-[11px] text-[var(--text-dim)]">
                    {skin.vibe}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  {skin.swatches.map((swatch) => (
                    <span
                      key={`${skin.id}-${swatch}`}
                      className="h-3.5 w-3.5 rounded-full border border-white/20"
                      style={{ backgroundColor: swatch }}
                    />
                  ))}
                </span>
              </button>
            ))}
          </div>
        )}

        {step === 5 && (
          <div className="space-y-2">
            {checkRow(
              health ? true : healthError ? false : null,
              healthError ? "Couldn't reach your house" : 'Your house is awake',
              healthError
                ? 'The app loaded but the check-in failed. Give it a moment — free hosting sometimes needs a minute to wake up — then tap Check again.'
                : health?.version
                  ? `The Shell v${health.version} is up and answering.`
                  : 'The app is up and answering.'
            )}
            {checkRow(
              health ? Boolean(health.hasKey || health.hasTextKey) : null,
              health && !health.hasKey && !health.hasTextKey
                ? 'Your key still needs to go in'
                : 'Your key is in',
              health && !health.hasKey && !health.hasTextKey ? (
                <>
                  Without it, {displayName} can't reply yet. In Render, open your service,
                  tap <strong>Environment</strong>, and add{' '}
                  <strong>GEMINI_API_KEY</strong> with your free key from
                  aistudio.google.com/apikey — then come back and tap Check again.
                </>
              ) : health && !health.hasKey && health.hasTextKey ? (
                'Chat is powered by your chosen provider. Voice still needs a free Gemini key (GEMINI_API_KEY in Render → Environment) whenever you want it.'
              ) : (
                'Chat and voice have what they need to talk.'
              )
            )}
            {checkRow(
              health ? Boolean(health.hasPassword) : null,
              health && !health.hasPassword ? 'Front-door lock is off' : 'Front-door lock is on',
              health && !health.hasPassword
                ? 'Anyone who finds your app address could use it. Add APP_ACCESS_PASSWORD in Render → Environment to lock it to just you.'
                : 'Only someone with your password gets in.'
            )}
            {checkRow(
              true,
              cloudSyncConfigured ? 'Saving here, cloud sync ready' : 'Saving on this device',
              cloudSyncConfigured
                ? 'Chats and memories save on this device, and sync to your own cloud when you sign in.'
                : 'Chats and memories save in this browser on this device. Export a backup now and then from the menu — cloud sync is an optional extra you can add later.'
            )}
            <button
              type="button"
              onClick={() => void checkHealth()}
              className="text-xs font-semibold text-[var(--accent)] underline-offset-2 hover:underline cursor-pointer"
            >
              Check again
            </button>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-3 text-sm leading-relaxed text-[var(--text-dim)]">
            <p className="flex items-center gap-2 text-[var(--text-main)]">
              <Heart className="h-4 w-4 text-[var(--accent)]" />
              <strong>
                {companionName.trim() ? `${companionName.trim()} is home.` : 'Your companion is home.'}
              </strong>
            </p>
            <p>
              Say hi — that's it, that's the whole setup. Anything you want to change later
              lives in Profile, and this little walkthrough is waiting in System whenever you
              want it again.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-1">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="rounded-xl border border-[var(--border-panel)] px-4 py-2.5 text-xs font-semibold text-[var(--text-dim)] transition-colors hover:text-[var(--text-main)] cursor-pointer"
            >
              Back
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void saveAndClose()}
              className="rounded-xl px-3 py-2.5 text-xs font-semibold text-[var(--text-faint)] transition-colors hover:text-[var(--text-main)] cursor-pointer"
            >
              Skip for now
            </button>
          )}
          {isLast ? (
            <button
              type="button"
              onClick={() => void saveAndClose()}
              disabled={saving}
              className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-black/80 transition-opacity disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving…' : 'Say hi'}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => void saveAndClose()}
                  className="rounded-xl px-3 py-2.5 text-xs font-semibold text-[var(--text-faint)] transition-colors hover:text-[var(--text-main)] cursor-pointer"
                >
                  Skip
                </button>
              )}
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(STEP_TITLES.length - 1, s + 1))}
                className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-black/80 cursor-pointer"
              >
                {step === 0 ? "Let's go" : 'Next'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
