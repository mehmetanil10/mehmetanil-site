import * as Dialog from "@radix-ui/react-dialog";
import confetti from "canvas-confetti";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./new-year-card.module.css";

const countdownSeconds = 10;

export default function NewYearCard({ onDismiss }: { onDismiss: () => void }) {
  const [open, setOpen] = useState(true);
  const [seconds, setSeconds] = useState(countdownSeconds);
  const closeButton = useRef<HTMLButtonElement>(null);
  const revealed = seconds === 0;

  useEffect(() => {
    if (!open) return;

    if (revealed) {
      const compact = window.innerWidth < 600 || window.innerHeight < 550;
      for (const left of [true, false]) {
        void confetti({
          origin: { x: left ? 0.09 : 0.91, y: 0.72 },
          angle: left ? 65 : 115,
          spread: 62,
          startVelocity: compact ? 38 : 54,
          particleCount: compact ? 55 : 95,
          scalar: compact ? 0.8 : 1,
          colors: ["#ffcf65", "#fff5d9", "#de9638", "#ffdf9b", "#ffffff"],
          shapes: ["square", "square", "circle", "star"],
          disableForReducedMotion: true,
          zIndex: 120,
        });
      }
      return () => confetti.reset();
    }

    // Derive each tick from the deadline so a throttled tab doesn't drift.
    const deadline = performance.now() + countdownSeconds * 1000;
    let timer: number;
    function tick() {
      const ms = deadline - performance.now();
      const remaining = Math.max(0, Math.ceil(ms / 1000));
      setSeconds(remaining);
      if (remaining > 0) {
        timer = window.setTimeout(tick, ms - (remaining - 1) * 1000);
      }
    }
    tick();
    return () => window.clearTimeout(timer);
  }, [open, revealed]);

  function dismiss() {
    setOpen(false);
    onDismiss();
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && dismiss()}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay}>
          <Dialog.Content className={styles.card}>
            <Dialog.Close
              ref={closeButton}
              aria-label="Yeni yıl mesajını kapat"
              className={styles.close}
            >
              <X size={21} strokeWidth={1.6} aria-hidden="true" />
            </Dialog.Close>
            <div className={styles.sky} aria-hidden="true">
              <span className={styles.year}>2027</span>
            </div>
            <Dialog.Title className="sr-only">2027 yeni yıl kartı</Dialog.Title>
            <Dialog.Description className="sr-only">
              {revealed ? "Kart açıldı." : `Kart ${countdownSeconds} saniye sonra otomatik olarak açılacak.`}
            </Dialog.Description>
            <div className={styles.stage}>
              {!revealed && (
                <div className={styles.countdown}>
                  <div className={styles.dial} role="timer" aria-label={`${seconds} saniye kaldı`}>
                    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
                      <circle cx="50" cy="50" r="47" stroke="#f2cd8933" />
                      <circle
                        cx="50" cy="50" r="47" stroke="currentColor"
                        strokeWidth="2" strokeLinecap="round" pathLength={countdownSeconds}
                        strokeDasharray={countdownSeconds} strokeDashoffset={countdownSeconds - seconds}
                      />
                    </svg>
                    <span key={seconds}>{seconds}</span>
                  </div>
                  <button
                    type="button"
                    className={styles.skip}
                    onClick={() => {
                      closeButton.current?.focus();
                      setSeconds(0);
                    }}
                  >
                    Kartı şimdi aç <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              )}
              <div aria-live="polite" aria-atomic="true" className={styles.message}>
                <div className={revealed ? styles.revealed : "invisible"}>
                  <h2 className={styles.title}>Mutlu Yıllar!</h2>
                  <p className={styles.wish}>
                    Yeni yılın size ve sevdiklerinize sağlık, huzur ve mutluluk
                    getirmesini dilerim.
                  </p>
                  <p className={styles.signature}>Mehmet Anıl</p>
                </div>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
