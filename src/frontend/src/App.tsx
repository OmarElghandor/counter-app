import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Loader2, Minus, Plus, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  useDecrement,
  useGetCount,
  useIncrement,
  useReset,
} from "./hooks/useQueries";

function CountDisplay({
  value,
  isLoading,
}: { value: bigint | undefined; isLoading: boolean }) {
  const [animKey, setAnimKey] = useState(0);
  const prevValue = useRef<bigint | undefined>(undefined);

  useEffect(() => {
    if (value !== undefined && value !== prevValue.current) {
      setAnimKey((k) => k + 1);
      prevValue.current = value;
    }
  }, [value]);

  const num = value !== undefined ? Number(value) : 0;
  const isNegative = num < 0;
  const displayStr = num.toString();

  return (
    <div
      data-ocid="counter.panel"
      className="relative flex flex-col items-center justify-center py-8"
    >
      {/* Ambient glow */}
      <div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{
          background: isNegative
            ? "oklch(0.55 0.22 25 / 0.25)"
            : "oklch(0.74 0.19 52 / 0.25)",
          width: "380px",
          height: "260px",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          transition: "background 0.4s ease",
        }}
      />

      {/* Label */}
      <p className="font-display text-xs tracking-[0.35em] uppercase text-muted-foreground mb-4 select-none z-10">
        Current Count
      </p>

      {/* Number */}
      <div className="z-10 min-h-[9rem] flex items-center justify-center">
        {isLoading && value === undefined ? (
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        ) : (
          <AnimatePresence mode="wait">
            <motion.span
              key={animKey}
              initial={{ opacity: 0.3, scale: 0.88, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.08, y: -8 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              className={`font-mono font-bold select-none leading-none tabular-nums ${
                isNegative
                  ? "text-destructive counter-glow-negative"
                  : "text-primary counter-glow"
              }`}
              style={{ fontSize: "clamp(4.5rem, 18vw, 8.5rem)" }}
            >
              {displayStr}
            </motion.span>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const { data: count, isLoading } = useGetCount();
  const increment = useIncrement();
  const decrement = useDecrement();
  const reset = useReset();

  const isPending =
    increment.isPending || decrement.isPending || reset.isPending;

  const handleIncrement = async () => {
    try {
      await increment.mutateAsync();
    } catch {
      toast.error("Failed to increment");
    }
  };

  const handleDecrement = async () => {
    try {
      await decrement.mutateAsync();
    } catch {
      toast.error("Failed to decrement");
    }
  };

  const handleReset = async () => {
    try {
      await reset.mutateAsync();
      toast.success("Counter reset to zero");
    } catch {
      toast.error("Failed to reset");
    }
  };

  return (
    <div className="min-h-screen bg-background grid-bg flex flex-col">
      <Toaster />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between px-6 py-5 border-b border-border/60"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-2 h-2 rounded-full bg-primary"
            style={{ boxShadow: "0 0 8px oklch(0.74 0.19 52 / 0.9)" }}
          />
          <span className="font-display font-semibold text-sm tracking-widest text-foreground/80 uppercase">
            Counter
          </span>
        </div>
        <span className="font-mono text-xs text-muted-foreground tracking-widest">
          ICP·<span className="text-primary/70">LIVE</span>
        </span>
      </motion.header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center gap-10 px-4">
        {/* Count display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.55,
            delay: 0.1,
            type: "spring",
            stiffness: 180,
          }}
        >
          <CountDisplay value={count} isLoading={isLoading} />
        </motion.div>

        {/* Primary controls: − / + */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex items-center gap-6"
        >
          {/* Decrement */}
          <Button
            data-ocid="counter.secondary_button"
            variant="outline"
            onClick={handleDecrement}
            disabled={isPending}
            className="w-16 h-16 rounded-full border-2 border-border bg-card/60 hover:border-muted-foreground/40 hover:bg-secondary transition-all duration-200 group"
            aria-label="Decrement"
          >
            {decrement.isPending ? (
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
            ) : (
              <Minus className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
            )}
          </Button>

          {/* Increment — largest, most prominent */}
          <Button
            data-ocid="counter.primary_button"
            onClick={handleIncrement}
            disabled={isPending}
            className="w-20 h-20 rounded-full border-0 font-bold text-primary-foreground shadow-amber hover:shadow-amber-lg active:scale-95 transition-all duration-200"
            style={{ background: "oklch(0.74 0.19 52)" }}
            aria-label="Increment"
          >
            {increment.isPending ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Plus className="w-6 h-6" />
            )}
          </Button>
        </motion.div>

        {/* Reset */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Button
            data-ocid="counter.delete_button"
            variant="ghost"
            size="sm"
            onClick={handleReset}
            disabled={isPending}
            className="gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200 font-display text-xs tracking-[0.25em] uppercase"
          >
            {reset.isPending ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <RotateCcw className="w-3 h-3" />
            )}
            Reset
          </Button>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="py-5 text-center border-t border-border/40"
      >
        <p className="text-xs text-muted-foreground font-display">
          &copy; {new Date().getFullYear()}. Built with &hearts; using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary/70 hover:text-primary transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </motion.footer>
    </div>
  );
}
