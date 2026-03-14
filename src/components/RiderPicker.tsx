import { getRiders } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";
import { useState } from "react";

interface RiderPickerProps {
  label: string;
  positions: [number | null, number | null, number | null];
  onSelect: (position: number, riderNumber: number) => void;
  onRemove: (position: number) => void;
  disabledRiders: number[];
  locked?: boolean;
}

const POS_LABELS = ["P1", "P2", "P3"];
const POS_COLORS = ["text-yellow-400", "text-zinc-300", "text-amber-600"];

export default function RiderPicker({ label, positions, onSelect, onRemove, disabledRiders, locked }: RiderPickerProps) {
  const [activePos, setActivePos] = useState<number | null>(null);
  const riders = getRiders();
  const selectedInThisGroup = positions.filter((r): r is number => r !== null);

  return (
    <div className="space-y-3">
      <h3 className="font-display text-[10px] font-700 uppercase tracking-[0.2em] text-muted-foreground">{label}</h3>

      <div className="grid grid-cols-3 gap-2">
        {positions.map((rider, i) => {
          const riderData = rider ? riders.find(r => r.number === rider) : null;
          const isActive = activePos === i;
          return (
            <button
              key={i}
              onClick={() => !locked && setActivePos(isActive ? null : i)}
              disabled={locked}
              className={`relative rounded-sm border p-3 text-center transition-all ${
                locked
                  ? "opacity-60 cursor-default border-border bg-card"
                  : isActive
                  ? "border-primary bg-[#140000] shadow-racing"
                  : rider
                  ? "border-border bg-card"
                  : "border-dashed border-border bg-muted/20"
              }`}
            >
              <span className={`block text-[11px] font-display font-800 uppercase tracking-wider mb-1.5 ${POS_COLORS[i]}`}>
                {POS_LABELS[i]}
              </span>
              {riderData ? (
                <div className="relative">
                  <span className="block text-xs font-display font-700 uppercase text-foreground leading-tight">
                    {riderData.name.split(" ").pop()}
                  </span>
                  <span className="block text-[10px] text-muted-foreground mt-0.5">#{riderData.number}</span>
                  {!locked && (
                    <button
                      onClick={(e) => { e.stopPropagation(); onRemove(i); }}
                      className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-destructive flex items-center justify-center"
                    >
                      <X size={9} className="text-white" />
                    </button>
                  )}
                </div>
              ) : (
                <span className="text-[11px] text-muted-foreground font-body">{locked ? "—" : "Pick"}</span>
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {activePos !== null && !locked && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="max-h-52 overflow-y-auto rounded-sm border border-border bg-card divide-y divide-border">
              {riders.map((rider) => {
                const isDisabled = disabledRiders.includes(rider.number) || selectedInThisGroup.includes(rider.number);
                const isSelected = positions[activePos!] === rider.number;
                return (
                  <button
                    key={rider.number}
                    disabled={isDisabled && !isSelected}
                    onClick={() => { onSelect(activePos!, rider.number); setActivePos(null); }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-left transition-colors ${
                      isDisabled && !isSelected
                        ? "opacity-25 cursor-not-allowed"
                        : "hover:bg-secondary active:bg-secondary"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-display font-700 text-muted-foreground w-6">#{rider.number}</span>
                      <div>
                        <span className="text-sm font-display font-700 uppercase text-foreground">{rider.name}</span>
                        <span className="block text-[10px] text-muted-foreground font-body">{rider.team}</span>
                      </div>
                    </div>
                    {isSelected && <Check size={14} className="text-primary" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
