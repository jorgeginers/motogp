import { useState } from "react";
import { getCalendar, getPhases, getResults, getPredictions, getGPScores, getRiderByNumber } from "@/lib/data";
import HeroHeader from "@/components/HeroHeader";
import { motion } from "framer-motion";
import { ChevronDown, Check, X } from "lucide-react";

export default function Results() {
  const calendar = getCalendar();
  const phases = getPhases();
  const completedGPs = calendar.filter(gp => phases[gp.id] === "completed");
  const [selectedGPId, setSelectedGPId] = useState(completedGPs[completedGPs.length - 1]?.id || calendar[0]?.id);

  const results = getResults();
  const sprintResult = results.find(r => r.gpId === selectedGPId && r.type === "sprint");
  const raceResult = results.find(r => r.gpId === selectedGPId && r.type === "race");
  const scores = getGPScores(selectedGPId);
  const preds = getPredictions();

  const jorgeTotal = scores.jorge.sprint + scores.jorge.race;
  const alexTotal = scores.alex.sprint + scores.alex.race;
  const gpWinner = jorgeTotal > alexTotal ? "Jorge" : alexTotal > jorgeTotal ? "Alex" : "Tie";

  const renderPodium = (result: { podium: [number, number, number] } | undefined, label: string) => {
    const posLabels = ["🥇", "🥈", "🥉"];
    return (
      <div className="bg-card rounded-sm border border-border overflow-hidden">
        <div className="px-4 py-3 border-b border-border">
          <span className="text-[10px] font-display font-700 uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
        </div>
        {!result ? (
          <p className="text-sm text-muted-foreground font-body px-4 py-4">No results yet</p>
        ) : (
          <div className="px-4 py-3 space-y-2.5">
            {result.podium.map((num, i) => {
              const rider = getRiderByNumber(num);
              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-lg w-7">{posLabels[i]}</span>
                  <span className="font-display font-700 uppercase text-sm text-foreground tracking-wide">{rider?.name || `#${num}`}</span>
                  <span className="text-[10px] text-muted-foreground ml-auto font-body">#{num}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderUserBreakdown = (user: "Jorge" | "Alex") => {
    const sprintPred = preds.find(p => p.user === user && p.gpId === selectedGPId && p.type === "sprint");
    const racePred = preds.find(p => p.user === user && p.gpId === selectedGPId && p.type === "race");
    const userScores = user === "Jorge" ? scores.jorge : scores.alex;
    const total = userScores.sprint + userScores.race;

    return (
      <div className="bg-card rounded-sm border border-border overflow-hidden">
        <div className="h-[2px] gradient-racing" />
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <span className="font-display font-800 uppercase text-sm text-foreground tracking-wider">{user}</span>
          <span className="font-display font-900 text-2xl text-gradient-racing">{total} pts</span>
        </div>
        <div className="grid grid-cols-2 gap-2 p-3">
          <div className="bg-secondary rounded-sm p-2.5 text-center">
            <span className="block text-[9px] font-display uppercase tracking-wider text-muted-foreground mb-1">Sprint</span>
            <span className="font-display font-800 text-lg text-foreground">{userScores.sprint}</span>
          </div>
          <div className="bg-secondary rounded-sm p-2.5 text-center">
            <span className="block text-[9px] font-display uppercase tracking-wider text-muted-foreground mb-1">Race</span>
            <span className="font-display font-800 text-lg text-foreground">{userScores.race}</span>
          </div>
        </div>
        {(sprintPred || racePred) && (
          <div className="px-4 pb-3 space-y-1">
            {sprintPred && sprintResult && sprintPred.podium.map((r, i) => {
              const match = r === sprintResult.podium[i];
              return (
                <div key={`s${i}`} className={`flex items-center gap-1.5 text-[11px] font-body ${match ? "text-green-400" : "text-muted-foreground"}`}>
                  {match ? <Check size={11} /> : <X size={11} />}
                  Sprint P{i + 1}: {getRiderByNumber(r)?.name.split(" ").pop()}
                </div>
              );
            })}
            {racePred && raceResult && racePred.podium.map((r, i) => {
              const match = r === raceResult.podium[i];
              return (
                <div key={`r${i}`} className={`flex items-center gap-1.5 text-[11px] font-body ${match ? "text-green-400" : "text-muted-foreground"}`}>
                  {match ? <Check size={11} /> : <X size={11} />}
                  Race P{i + 1}: {getRiderByNumber(r)?.name.split(" ").pop()}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen pb-24">
      <HeroHeader subtitle="GP Results" />
      <div className="px-4 pt-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <div className="relative">
            <select value={selectedGPId} onChange={(e) => setSelectedGPId(e.target.value)}
              className="w-full appearance-none bg-card border border-border rounded-sm px-4 py-3.5 pr-10 font-body text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary">
              {calendar.map((g) => <option key={g.id} value={g.id}>{g.flag} {g.name} — Rd {g.round}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>

          {(sprintResult || raceResult) && (
            <div className="bg-card border border-border rounded-sm overflow-hidden text-center shadow-card">
              <div className="h-[3px] gradient-racing" />
              <div className="py-5 px-4">
                <span className="text-[9px] font-display font-700 uppercase tracking-[0.2em] text-muted-foreground">GP Winner</span>
                <span className="block font-display font-900 text-3xl text-gradient-racing mt-1">
                  {gpWinner === "Tie" ? "🤝 Tie!" : `🏆 ${gpWinner}`}
                </span>
                <span className="text-xs text-muted-foreground font-body mt-1 block">{jorgeTotal} — {alexTotal}</span>
              </div>
            </div>
          )}

          {renderPodium(sprintResult, "Sprint Podium")}
          {renderPodium(raceResult, "Race Podium")}
          {renderUserBreakdown("Jorge")}
          {renderUserBreakdown("Alex")}
        </motion.div>
      </div>
    </div>
  );
}
