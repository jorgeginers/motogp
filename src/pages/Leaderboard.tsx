import { getTotalScores, getCalendar, getPhases, getGPScores } from "@/lib/data";
import HeroHeader from "@/components/HeroHeader";
import { motion } from "framer-motion";
import { Crown, TrendingUp } from "lucide-react";

export default function Leaderboard() {
  const scores = getTotalScores();
  const calendar = getCalendar();
  const phases = getPhases();
  const completedGPs = calendar.filter(gp => phases[gp.id] === "completed");

  const leader = scores.jorge > scores.alex ? "Jorge" : scores.alex > scores.jorge ? "Alex" : null;
  const gap = Math.abs(scores.jorge - scores.alex);

  return (
    <div className="min-h-screen pb-24">
      <HeroHeader subtitle="Season Ranking" />

      <div className="px-4 pt-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">

          {/* Leader Card */}
          <div className="bg-card border border-border rounded-sm overflow-hidden shadow-card text-center">
            <div className="h-[3px] gradient-racing" />
            <div className="py-8 px-6">
              <Crown size={28} className="text-primary mx-auto mb-3" />
              {leader ? (
                <>
                  <span className="font-display font-900 text-5xl uppercase text-gradient-racing">{leader}</span>
                  <p className="text-[11px] text-muted-foreground mt-2 font-body uppercase tracking-wider">leads by {gap} points</p>
                </>
              ) : (
                <>
                  <span className="font-display font-900 text-4xl uppercase text-foreground">Tied!</span>
                  <p className="text-[11px] text-muted-foreground mt-2 font-body">Both on {scores.jorge} points</p>
                </>
              )}
            </div>
          </div>

          {/* Score Cards */}
          <div className="grid grid-cols-2 gap-2">
            {(["Jorge", "Alex"] as const).map((name) => {
              const pts = name === "Jorge" ? scores.jorge : scores.alex;
              const isLeader = leader === name;
              return (
                <div key={name} className={`rounded-sm border p-5 text-center relative overflow-hidden ${isLeader ? "border-primary/30 bg-[#100000]" : "border-border bg-card"}`}>
                  {isLeader && <div className="absolute top-0 left-0 right-0 h-0.5 gradient-racing" />}
                  {isLeader && <TrendingUp size={12} className="text-primary mx-auto mb-2" />}
                  <span className="block text-[9px] font-display font-700 uppercase tracking-[0.2em] text-muted-foreground mb-1">{name}</span>
                  <span className={`font-display font-900 text-5xl leading-none ${isLeader ? "text-gradient-racing" : "text-foreground"}`}>{pts}</span>
                  <span className="block text-[9px] font-display uppercase tracking-wider text-muted-foreground mt-1">{completedGPs.length} GPs</span>
                </div>
              );
            })}
          </div>

          {/* Race by Race */}
          {completedGPs.length > 0 && (
            <div>
              <div className="text-[9px] font-display font-700 uppercase tracking-[0.2em] text-muted-foreground mb-2">Race by Race</div>
              <div className="space-y-1.5">
                {completedGPs.map(gp => {
                  const gpScores = getGPScores(gp.id);
                  const jTotal = gpScores.jorge.sprint + gpScores.jorge.race;
                  const aTotal = gpScores.alex.sprint + gpScores.alex.race;
                  const w = jTotal > aTotal ? "J" : aTotal > jTotal ? "A" : "T";
                  return (
                    <div key={gp.id} className="flex items-center justify-between bg-card rounded-sm border border-border px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm">{gp.flag}</span>
                        <div>
                          <span className="text-xs font-display font-700 uppercase text-foreground tracking-wide">{gp.name}</span>
                          <span className="block text-[9px] text-muted-foreground font-body">Round {gp.round}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 font-display font-800 text-sm">
                        <span className={w === "J" ? "text-primary" : "text-muted-foreground"}>{jTotal}</span>
                        <span className="text-muted-foreground/30 text-xs">—</span>
                        <span className={w === "A" ? "text-primary" : "text-muted-foreground"}>{aTotal}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {completedGPs.length === 0 && (
            <div className="mt-8 text-center text-sm text-muted-foreground font-body">
              No completed GPs yet. Scores will appear here after results are entered.
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
