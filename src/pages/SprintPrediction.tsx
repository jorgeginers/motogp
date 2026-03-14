import { useState, useEffect } from "react";
import { getCurrentGP, getCalendar, getPhases, getPredictions, savePrediction, GPPhase } from "@/lib/data";
import RiderPicker from "@/components/RiderPicker";
import HeroHeader from "@/components/HeroHeader";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Save, Lock, ChevronDown } from "lucide-react";

type User = "Jorge" | "Alex";

export default function SprintPrediction() {
  const calendar = getCalendar();
  const phases = getPhases();
  const currentGP = getCurrentGP();
  const [selectedGPId, setSelectedGPId] = useState(currentGP?.id || calendar[0]?.id);
  const [user, setUser] = useState<User>("Jorge");
  const phase: GPPhase = phases[selectedGPId] || "upcoming";
  const canPredict = phase === "sprint_open";
  const existing = getPredictions().find(p => p.user === user && p.gpId === selectedGPId && p.type === "sprint");
  const [podium, setPodium] = useState<[number | null, number | null, number | null]>(existing?.podium || [null, null, null]);

  useEffect(() => {
    const ex = getPredictions().find(p => p.user === user && p.gpId === selectedGPId && p.type === "sprint");
    setPodium(ex?.podium || [null, null, null]);
  }, [user, selectedGPId]);

  const handleSave = () => {
    if (podium.some(r => r === null)) { toast.error("Select all 3 riders"); return; }
    savePrediction({ user, gpId: selectedGPId, type: "sprint", podium: podium as [number, number, number], timestamp: Date.now() });
    toast.success(`Sprint prediction saved for ${user}!`);
  };

  return (
    <div className="min-h-screen pb-24">
      <HeroHeader subtitle="Sprint Prediction" />
      <div className="px-4 pt-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="flex gap-2">
            {(["Jorge", "Alex"] as User[]).map((u) => (
              <button key={u} onClick={() => setUser(u)}
                className={`flex-1 py-3 rounded-sm font-display font-800 uppercase tracking-[0.1em] text-sm transition-all ${user === u ? "gradient-racing text-white shadow-racing" : "bg-secondary text-muted-foreground"}`}>
                {u}
              </button>
            ))}
          </div>
          <div className="relative">
            <select value={selectedGPId} onChange={(e) => setSelectedGPId(e.target.value)}
              className="w-full appearance-none bg-card border border-border rounded-sm px-4 py-3.5 pr-10 font-body text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary">
              {calendar.map((g) => <option key={g.id} value={g.id}>{g.flag} {g.name} — Rd {g.round}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
          <div className={`text-[10px] font-display font-700 uppercase tracking-[0.15em] ${canPredict ? "text-primary" : "text-muted-foreground"}`}>
            {canPredict ? "⚡ Sprint predictions are OPEN" : phase === "upcoming" ? "🔒 Not open yet" : "🔒 Sprint predictions are CLOSED"}
          </div>
          <RiderPicker label="Sprint Podium · 12 / 9 / 7 pts" positions={podium}
            onSelect={(pos, rider) => { const next = [...podium] as typeof podium; next[pos] = rider; setPodium(next); }}
            onRemove={(pos) => { const next = [...podium] as typeof podium; next[pos] = null; setPodium(next); }}
            disabledRiders={[]} locked={!canPredict} />
          {canPredict ? (
            <button onClick={handleSave} className="w-full gradient-racing text-white font-display font-800 uppercase tracking-[0.12em] text-sm py-3.5 rounded-sm shadow-racing flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
              <Save size={15} /> Save Sprint Prediction
            </button>
          ) : (
            <div className="w-full bg-secondary text-muted-foreground font-display font-700 uppercase tracking-[0.1em] text-sm py-3.5 rounded-sm flex items-center justify-center gap-2">
              <Lock size={13} /> {phase === "upcoming" ? "Not open yet" : "Sprint predictions locked"}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
