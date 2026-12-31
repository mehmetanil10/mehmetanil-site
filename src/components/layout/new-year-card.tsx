import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import styles from "./new-year-card.module.css";

export default function NewYearCard({ onDismiss }: { onDismiss: () => void }) {
  return (
    <Dialog.Root defaultOpen onOpenChange={(open) => !open && onDismiss()}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay}>
          <Dialog.Content className={styles.card}>
            <Dialog.Close
              aria-label="Yeni yıl mesajını kapat"
              className={styles.close}
            >
              <X size={21} strokeWidth={1.6} aria-hidden="true" />
            </Dialog.Close>
            <div className={styles.sky} aria-hidden="true">
              <span className={styles.year}>2027</span>
            </div>
            <div className={styles.message}>
              <Dialog.Title className={styles.title}>
                Mutlu Yıllar!
              </Dialog.Title>
              <Dialog.Description className={styles.wish}>
                Yeni yılın size ve sevdiklerinize sağlık, huzur ve mutluluk
                getirmesini dilerim.
              </Dialog.Description>
              <p className={styles.signature}>Mehmet Anıl</p>
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
