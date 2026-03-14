import { getCalendar, getPhases, getGPScores, getResults, getRiderByNumber } from "@/lib/data";
import HeroHeader from "@/components/HeroHeader";
import { motion } from "framer-motion";

export default function GpHistory() {
  const calendar = getCalendar();
  const phases = getPhases();
  const results = getResults();
  const completedGPs = calendar.filter(gp => phases[gp.id] === "completed");

  return (
    <div className="min-h-screen pb-24">
      <HeroHeader subtitle="GP History" />
      <div className="px-4 pt-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          {completedGPs.length === 0 && (
            <div className="text-center text-sm text-muted-foreground font-body mt-12">No completed GPs yet.</div>
          )}
          <div className="space-y-3">
            {completedGPs.map(gp => {
              const gpScores = getGPScores(gp.id);
              const jTotal = gpScores.jorge.sprint + gpScores.jorge.race;
              const aTotal = gpScores.alex.sprint + gpScores.alex.race;
              const winner = jTotal > aTotal ? "Jorge 🏆" : aTotal > jTotal ? "Alex 🏆" : "Tie 🤝";
              const sprintResult = results.find(r => r.gpId === gp.id && r.type === "sprint");
              const raceResult = results.find(r => r.gpId === gp.id && r.type === "race");

              return (
                <div key={gp.id} className="bg-card rounded-sm border border-border overflow-hidden shadow-card">
                  <div className="h-[2px] gradient-racing" />
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{gp.flag}</span>
                        <div>
                          <span className="font-display font-800 text-sm uppercase text-foreground tracking-wide">{gp.name}</span>
                          <span className="block text-[9px] text-muted-foreground font-body uppercase tracking-wider">Round {gp.round} · {gp.circuit}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-display font-700 text-primary uppercase tracking-wide">{winner}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-[11px] mb-3">
                      {sprintResult && (
                        <div className="bg-secondary rounded-sm p-2.5">
                          <span className="block text-[9px] text-muted-foreground font-display uppercase tracking-wider mb-1.5">Sprint</span>
                          {sprintResult.podium.map((num, i) => (
                            <div key={i} className="text-foreground font-body">
                              P{i + 1}: {getRiderByNumber(num)?.name.split(" ").pop()}
                            </div>
                          ))}
                        </div>
                      )}
                      {raceResult && (
                        <div className="bg-secondary rounded-sm p-2.5">
                          <span className="block text-[9px] text-muted-foreground font-display uppercase tracking-wider mb-1.5">Race</span>
                          {raceResult.podium.map((num, i) => (
                            <div key={i} className="text-foreground font-body">
                              P{i + 1}: {getRiderByNumber(num)?.name.split(" ").pop()}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between pt-3 border-t border-border text-xs font-body">
                      <span className="text-muted-foreground">Jorge: <span className="text-foreground font-display font-700">{jTotal} pts</span></span>
                      <span className="text-muted-foreground">Alex: <span className="text-foreground font-display font-700">{aTotal} pts</span></span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
