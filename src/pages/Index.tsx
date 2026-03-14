import { getCalendar, getPhases, getTotalScores, getCurrentGP, getGPScores, GPPhase } from "@/lib/data";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Zap, Flag, Trophy, Calendar, Eye } from "lucide-react";
import HeroHeader from "@/components/HeroHeader";

const phaseConfig: Record<GPPhase, { label: string; color: string; cta: string; route: string; icon: any }> = {
  upcoming:      { label: "Coming Soon",                  color: "text-muted-foreground", cta: "View Calendar",         route: "/history",     icon: Calendar },
  sprint_open:   { label: "Sprint Prediction Open",       color: "text-primary",          cta: "Make Sprint Prediction",route: "/sprint",      icon: Zap },
  sprint_closed: { label: "Sprint Closed — Awaiting Race",color: "text-yellow-400",       cta: "View Status",           route: "/results",     icon: Eye },
  race_open:     { label: "Race Prediction Open",         color: "text-primary",          cta: "Make Race Prediction",  route: "/race",        icon: Flag },
  completed:     { label: "GP Completed",                 color: "text-green-400",        cta: "View Results",          route: "/results",     icon: Trophy },
};

export default function Index() {
  const navigate = useNavigate();
  const calendar = getCalendar();
  const phases = getPhases();
  const scores = getTotalScores();
  const currentGP = getCurrentGP();

  const currentPhase = currentGP ? (phases[currentGP.id] || "upcoming") : "upcoming";
  const config = phaseConfig[currentPhase];

  const completedGPs = calendar.filter(gp => phases[gp.id] === "completed");
  const lastGP = completedGPs[completedGPs.length - 1];
  const lastScores = lastGP ? getGPScores(lastGP.id) : null;

  const leader = scores.jorge > scores.alex ? "Jorge" : scores.alex > scores.jorge ? "Alex" : null;
  const gap = Math.abs(scores.jorge - scores.alex);

  return (
    <div className="min-h-screen pb-24">
      <HeroHeader subtitle="2026 Season · Picks" />

      <div className="px-4 space-y-3 pt-4">

        {/* Season Standings */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <div className="text-[9px] font-display font-700 uppercase tracking-[0.2em] text-muted-foreground mb-2">Season Standings</div>
          <div className="bg-card border border-border rounded-sm overflow-hidden shadow-card">
            <div className="flex items-stretch relative">
              {/* Jorge */}
              <div className={`flex-1 text-center py-5 px-4 relative ${leader === "Jorge" ? "bg-[#100000]" : ""}`}>
                {leader === "Jorge" && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 gradient-racing" />
                )}
                <span className="block text-[9px] font-display font-700 uppercase tracking-[0.2em] text-muted-foreground mb-1">Jorge</span>
                <span className={`font-display font-900 text-5xl leading-none ${leader === "Jorge" ? "text-gradient-racing" : "text-foreground"}`}>
                  {scores.jorge}
                </span>
                <span className="block text-[9px] font-display uppercase tracking-wider text-muted-foreground mt-1">pts</span>
              </div>
              {/* Divider */}
              <div className="flex flex-col items-center justify-center px-3">
                <div className="w-px h-12 bg-border" />
                <span className="text-[9px] font-display font-800 text-muted-foreground my-1">VS</span>
                <div className="w-px h-12 bg-border" />
              </div>
              {/* Alex */}
              <div className={`flex-1 text-center py-5 px-4 relative ${leader === "Alex" ? "bg-[#100000]" : ""}`}>
                {leader === "Alex" && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 gradient-racing" />
                )}
                <span className="block text-[9px] font-display font-700 uppercase tracking-[0.2em] text-muted-foreground mb-1">Alex</span>
                <span className={`font-display font-900 text-5xl leading-none ${leader === "Alex" ? "text-gradient-racing" : "text-foreground"}`}>
                  {scores.alex}
                </span>
                <span className="block text-[9px] font-display uppercase tracking-wider text-muted-foreground mt-1">pts</span>
              </div>
            </div>
            <div className="border-t border-border px-4 py-2 flex justify-between items-center">
              <span className="text-[10px] text-muted-foreground font-body">
                {leader ? <><span className="text-primary font-600">{leader}</span> leads by {gap} pts</> : "Tied"}
              </span>
              <span className="text-[10px] text-muted-foreground font-body">{completedGPs.length} GPs done</span>
            </div>
          </div>
        </motion.div>

        {/* Current GP */}
        {currentGP && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="text-[9px] font-display font-700 uppercase tracking-[0.2em] text-muted-foreground mb-2">Current Grand Prix</div>
            <div className="bg-card border border-border rounded-sm overflow-hidden shadow-card">
              <div className="h-[3px] gradient-racing" />
              <div className="px-4 pt-3 pb-1 flex items-center gap-2 border-b border-border">
                <config.icon size={12} className="text-primary flex-shrink-0" />
                <span className={`text-[10px] font-display font-700 uppercase tracking-[0.15em] ${config.color}`}>{config.label}</span>
              </div>
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <span className="text-4xl leading-none">{currentGP.flag}</span>
                  <div>
                    <h2 className="font-display font-900 text-2xl uppercase text-foreground leading-none tracking-wide">{currentGP.name}</h2>
                    <p className="text-[11px] text-muted-foreground mt-1 font-body uppercase tracking-wider">{currentGP.circuit}</p>
                    <div className="flex items-center gap-1.5 mt-2 text-[10px] text-muted-foreground font-body">
                      <Calendar size={10} />
                      <span>Round {currentGP.round} · {new Date(currentGP.raceDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => navigate(config.route)}
                  className="mt-4 w-full gradient-racing text-white font-display font-800 uppercase tracking-[0.12em] text-sm py-3.5 rounded-sm shadow-racing flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                >
                  {config.cta} <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Previous GP */}
        {lastGP && lastScores && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <div className="text-[9px] font-display font-700 uppercase tracking-[0.2em] text-muted-foreground mb-2">Previous GP</div>
            <div className="bg-card border border-border rounded-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{lastGP.flag}</span>
                  <div>
                    <span className="font-display font-700 text-sm uppercase text-foreground">{lastGP.name}</span>
                    <span className="block text-[9px] text-muted-foreground font-body uppercase tracking-wider">Round {lastGP.round}</span>
                  </div>
                </div>
                {(() => {
                  const jt = lastScores.jorge.sprint + lastScores.jorge.race;
                  const at = lastScores.alex.sprint + lastScores.alex.race;
                  const w = jt > at ? "Jorge" : at > jt ? "Alex" : null;
                  return w ? (
                    <span className="text-[9px] font-display font-800 uppercase tracking-wider text-primary border border-[#2a0000] bg-[#0f0000] px-2 py-1 rounded-sm">
                      {w} +{Math.abs(jt - at)}
                    </span>
                  ) : null;
                })()}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center bg-secondary rounded-sm py-3">
                  <span className="font-display font-900 text-2xl text-foreground">{lastScores.jorge.sprint + lastScores.jorge.race}</span>
                  <span className="block text-[9px] text-muted-foreground font-display uppercase tracking-wider mt-0.5">Jorge</span>
                </div>
                <div className="text-center bg-secondary rounded-sm py-3">
                  <span className="font-display font-900 text-2xl text-foreground">{lastScores.alex.sprint + lastScores.alex.race}</span>
                  <span className="block text-[9px] text-muted-foreground font-display uppercase tracking-wider mt-0.5">Alex</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Admin */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <button
            onClick={() => navigate("/admin")}
            className="w-full text-center text-[9px] text-muted-foreground/30 font-body py-2 uppercase tracking-[0.2em]"
          >
            ⚙ Admin Panel
          </button>
        </motion.div>
      </div>
    </div>
  );
}
