import { useState } from "react";
import { getCalendar, getRiders, saveRiders, getPhases, setPhase, getResults, saveResult, GPPhase, recalculateAllScores } from "@/lib/data";
import RiderPicker from "@/components/RiderPicker";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Settings, ChevronDown, Save, Trash2, Plus, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Tab = "phases" | "results" | "riders" | "calendar";
const PHASE_OPTIONS: { value: GPPhase; label: string }[] = [
  { value: "upcoming", label: "Upcoming" },
  { value: "sprint_open", label: "Sprint Open" },
  { value: "sprint_closed", label: "Sprint Closed" },
  { value: "race_open", label: "Race Open" },
  { value: "completed", label: "Completed" },
];

export default function Admin() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("phases");
  const [calendar] = useState(getCalendar());
  const [riders, setRidersState] = useState(getRiders());
  const [phases, setPhasesState] = useState(getPhases());
  const [selectedGP, setSelectedGP] = useState(calendar[0]?.id);
  const [resultType, setResultType] = useState<"sprint" | "race">("sprint");
  const existingResult = getResults().find(r => r.gpId === selectedGP && r.type === resultType);
  const [resultPodium, setResultPodium] = useState<[number | null, number | null, number | null]>(existingResult?.podium || [null, null, null]);
  const [newRider, setNewRider] = useState({ number: "", name: "", team: "" });

  const handlePhaseChange = (gpId: string, phase: GPPhase) => {
    setPhase(gpId, phase);
    setPhasesState({ ...phases, [gpId]: phase });
    toast.success("Phase updated");
  };

  const handleSaveResult = () => {
    if (resultPodium.some(r => r === null)) { toast.error("Select all 3 positions"); return; }
    saveResult({ gpId: selectedGP, type: resultType, podium: resultPodium as [number, number, number] });
    toast.success(`${resultType === "sprint" ? "Sprint" : "Race"} result saved!`);
  };

  const handleAddRider = () => {
    if (!newRider.number || !newRider.name || !newRider.team) { toast.error("Fill all fields"); return; }
    const updated = [...riders, { number: parseInt(newRider.number), name: newRider.name, team: newRider.team }];
    saveRiders(updated);
    setRidersState(updated);
    setNewRider({ number: "", name: "", team: "" });
    toast.success("Rider added");
  };

  const handleRemoveRider = (num: number) => {
    const updated = riders.filter(r => r.number !== num);
    saveRiders(updated);
    setRidersState(updated);
    toast.success("Rider removed");
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: "phases", label: "Phases" },
    { key: "results", label: "Results" },
    { key: "riders", label: "Riders" },
    { key: "calendar", label: "Calendar" },
  ];

  const inputClass = "w-full bg-secondary border border-border rounded-sm px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary font-body";

  return (
    <div className="min-h-screen pb-12 px-4 pt-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-5">
          <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground transition-colors"><ArrowLeft size={18} /></button>
          <div className="w-0.5 h-4 gradient-racing rounded-full" />
          <Settings size={16} className="text-primary" />
          <h1 className="font-display font-900 text-xl uppercase tracking-tight text-foreground">Admin Panel</h1>
        </div>
        <div className="flex gap-1 bg-secondary rounded-sm p-1 mb-4">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`flex-1 py-2 rounded-sm text-[10px] font-display font-800 uppercase tracking-wider transition-all ${tab === t.key ? "gradient-racing text-white shadow-racing" : "text-muted-foreground"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "phases" && (
          <div className="space-y-1.5">
            {calendar.map(gp => (
              <div key={gp.id} className="flex items-center justify-between bg-card rounded-sm border border-border px-3 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-sm">{gp.flag}</span>
                  <span className="text-xs font-display font-700 uppercase text-foreground truncate">{gp.name}</span>
                </div>
                <select value={phases[gp.id] || "upcoming"} onChange={(e) => handlePhaseChange(gp.id, e.target.value as GPPhase)}
                  className="bg-secondary text-foreground text-[10px] font-display font-700 uppercase rounded-sm px-2 py-1.5 border border-border focus:outline-none">
                  {PHASE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            ))}
          </div>
        )}

        {tab === "results" && (
          <div className="space-y-4">
            <div className="relative">
              <select value={selectedGP} onChange={(e) => { setSelectedGP(e.target.value); const ex = getResults().find(r => r.gpId === e.target.value && r.type === resultType); setResultPodium(ex?.podium || [null, null, null]); }}
                className="w-full appearance-none bg-card border border-border rounded-sm px-4 py-3 pr-10 font-body text-sm text-foreground focus:outline-none">
                {calendar.map(g => <option key={g.id} value={g.id}>{g.flag} {g.name}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>
            <div className="flex gap-2">
              {(["sprint", "race"] as const).map(t => (
                <button key={t} onClick={() => { setResultType(t); const ex = getResults().find(r => r.gpId === selectedGP && r.type === t); setResultPodium(ex?.podium || [null, null, null]); }}
                  className={`flex-1 py-2.5 rounded-sm text-xs font-display font-800 uppercase tracking-wider ${resultType === t ? "gradient-racing text-white" : "bg-secondary text-muted-foreground"}`}>
                  {t}
                </button>
              ))}
            </div>
            <RiderPicker label={`Official ${resultType} Podium`} positions={resultPodium}
              onSelect={(pos, rider) => { const next = [...resultPodium] as typeof resultPodium; next[pos] = rider; setResultPodium(next); }}
              onRemove={(pos) => { const next = [...resultPodium] as typeof resultPodium; next[pos] = null; setResultPodium(next); }}
              disabledRiders={[]} />
            <button onClick={handleSaveResult} className="w-full gradient-racing text-white font-display font-800 uppercase tracking-[0.12em] text-sm py-3 rounded-sm shadow-racing flex items-center justify-center gap-2">
              <Save size={14} /> Save {resultType} Result
            </button>
          </div>
        )}

        {tab === "riders" && (
          <div className="space-y-3">
            <div className="bg-card rounded-sm border border-border p-3 space-y-2">
              <input placeholder="Number" value={newRider.number} onChange={e => setNewRider({ ...newRider, number: e.target.value })} className={inputClass} type="number" />
              <input placeholder="Full Name" value={newRider.name} onChange={e => setNewRider({ ...newRider, name: e.target.value })} className={inputClass} />
              <input placeholder="Team" value={newRider.team} onChange={e => setNewRider({ ...newRider, team: e.target.value })} className={inputClass} />
              <button onClick={handleAddRider} className="w-full gradient-racing text-white font-display font-800 uppercase text-xs py-2.5 rounded-sm flex items-center justify-center gap-1.5">
                <Plus size={13} /> Add Rider
              </button>
            </div>
            <div className="space-y-1">
              {riders.map(r => (
                <div key={r.number} className="flex items-center justify-between bg-card rounded-sm border border-border px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] text-muted-foreground font-display font-700">#{r.number}</span>
                    <span className="text-xs font-display font-700 uppercase text-foreground">{r.name}</span>
                    <span className="text-[10px] text-muted-foreground font-body">{r.team}</span>
                  </div>
                  <button onClick={() => handleRemoveRider(r.number)} className="text-destructive"><Trash2 size={13} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "calendar" && (
          <div className="space-y-1.5">
            {calendar.map(gp => (
              <div key={gp.id} className="bg-card rounded-sm border border-border px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{gp.flag}</span>
                  <div>
                    <span className="text-xs font-display font-700 uppercase text-foreground">Rd {gp.round} — {gp.name}</span>
                    <span className="block text-[9px] text-muted-foreground font-body">{gp.circuit} · Sprint: {gp.sprintDate} · Race: {gp.raceDate}</span>
                  </div>
                </div>
              </div>
            ))}
            <p className="text-[9px] text-muted-foreground text-center mt-3 font-body">Edit via localStorage "motogp_calendar_2026" or src/lib/data.ts</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
