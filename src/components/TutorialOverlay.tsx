import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tutorialSteps } from "@/data/tutorialSteps";
import { Button } from "@/components/ui/button";

type Props = {
  open: boolean;
  onClose: () => void;
};

const TutorialOverlay = ({ open, onClose }: Props) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!open) setStep(0);
  }, [open]);

  const isLast = step === tutorialSteps.length - 1;

  const next = () => {
    if (isLast) onClose();
    else setStep((s) => s + 1);
  };

  const back = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const progress = ((step + 1) / tutorialSteps.length) * 100;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* BACKDROP */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* CARD */}
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.96 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 18,
            }}
            className="
              relative w-full max-w-md rounded-[28px]
              bg-gradient-to-br from-white/90 to-white/70
              backdrop-blur-xl border border-white/40
              px-8 py-8
              shadow-[0_30px_80px_rgba(0,0,0,0.35)]
            "
          >
            {/* 🌊 LIQUID PROGRESS */}
            <div className="relative h-2 w-full max-w-[220px] mx-auto mb-8 rounded-full bg-gray-300/60 overflow-hidden">
              <motion.div
                className="
                  absolute inset-y-0 left-0 rounded-full
                  bg-primary
                  shadow-[0_0_14px_rgba(59,130,246,0.6)]
                "
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{
                  type: "spring",
                  stiffness: 140,
                  damping: 20,
                  mass: 0.8,
                }}
              />
            </div>

            {/* CONTENT */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="text-center"
              >
                <motion.h2
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.05 }}
                  className="text-2xl sm:text-3xl font-bold text-primary mb-4 tracking-tight"
                >
                  {tutorialSteps[step].title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.12 }}
                  className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-8"
                >
                  {tutorialSteps[step].description}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <motion.div
                className="flex-1"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <Button
                  variant="outline"
                  className="w-full h-11 rounded-xl"
                  disabled={step === 0}
                  onClick={back}
                >
                  Back
                </Button>
              </motion.div>

              <motion.div
                className="flex-1"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <Button
                  className="w-full h-11 rounded-xl shadow-lg shadow-primary/25"
                  onClick={next}
                >
                  {isLast ? "Finish" : "Next"}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TutorialOverlay;
