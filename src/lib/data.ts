// ========== 2026 MotoGP Data Model ==========

const RIDERS_KEY = "motogp_riders_2026";
const CALENDAR_KEY = "motogp_calendar_2026";
const PREDICTIONS_KEY = "motogp_predictions_2026";
const RESULTS_KEY = "motogp_results_2026";
const PHASES_KEY = "motogp_phases_2026";

export interface Rider {
  number: number;
  name: string;
  team: string;
}

export interface GrandPrix {
  id: string;
  round: number;
  name: string;
  circuit: string;
  country: string;
  flag: string;
  sprintDate: string; // YYYY-MM-DD
  raceDate: string;   // YYYY-MM-DD
}

export type GPPhase = "upcoming" | "sprint_open" | "sprint_closed" | "race_open" | "completed";

export interface Prediction {
  user: "Jorge" | "Alex";
  gpId: string;
  type: "sprint" | "race";
  podium: [number, number, number];
  timestamp: number;
}

export interface OfficialResult {
  gpId: string;
  type: "sprint" | "race";
  podium: [number, number, number];
}

export const SPRINT_SCORING: Record<number, number> = { 1: 12, 2: 9, 3: 7 };
export const RACE_SCORING: Record<number, number> = { 1: 25, 2: 20, 3: 16 };

// ---------- Default 2026 Riders ----------
const DEFAULT_RIDERS: Rider[] = [
  { number: 93, name: "Marc Márquez", team: "Ducati Lenovo" },
  { number: 63, name: "Francesco Bagnaia", team: "Ducati Lenovo" },
  { number: 89, name: "Jorge Martín", team: "Aprilia Racing" },
  { number: 72, name: "Marco Bezzecchi", team: "Aprilia Racing" },
  { number: 37, name: "Pedro Acosta", team: "Red Bull KTM" },
  { number: 33, name: "Brad Binder", team: "Red Bull KTM" },
  { number: 20, name: "Fabio Quartararo", team: "Monster Yamaha" },
  { number: 42, name: "Alex Rins", team: "Monster Yamaha" },
  { number: 73, name: "Alex Márquez", team: "Gresini Racing" },
  { number: 54, name: "Fermín Aldeguer", team: "Gresini Racing" },
  { number: 49, name: "Fabio Di Giannantonio", team: "VR46 Racing" },
  { number: 21, name: "Franco Morbidelli", team: "VR46 Racing" },
  { number: 36, name: "Joan Mir", team: "Honda HRC" },
  { number: 10, name: "Luca Marini", team: "Honda HRC" },
  { number: 44, name: "Toprak Razgatlıoğlu", team: "Pramac Yamaha" },
  { number: 43, name: "Jack Miller", team: "Pramac Yamaha" },
  { number: 12, name: "Maverick Viñales", team: "Red Bull KTM Tech3" },
  { number: 23, name: "Enea Bastianini", team: "Red Bull KTM Tech3" },
  { number: 5, name: "Johann Zarco", team: "LCR Honda" },
  { number: 70, name: "Diogo Moreira", team: "LCR Honda" },
  { number: 25, name: "Raúl Fernández", team: "Trackhouse Aprilia" },
  { number: 75, name: "Ai Ogura", team: "Trackhouse Aprilia" },
];

// ---------- Default 2026 Calendar ----------
const DEFAULT_CALENDAR: GrandPrix[] = [
  { id: "thai", round: 1, name: "Thai GP", circuit: "Buriram", country: "Thailand", flag: "🇹🇭", sprintDate: "2026-02-28", raceDate: "2026-03-01" },
  { id: "brazil", round: 2, name: "Brazilian GP", circuit: "Goiânia", country: "Brazil", flag: "🇧🇷", sprintDate: "2026-03-21", raceDate: "2026-03-22" },
  { id: "americas", round: 3, name: "Americas GP", circuit: "COTA", country: "USA", flag: "🇺🇸", sprintDate: "2026-03-28", raceDate: "2026-03-29" },
  { id: "qatar", round: 4, name: "Qatar GP", circuit: "Lusail", country: "Qatar", flag: "🇶🇦", sprintDate: "2026-04-11", raceDate: "2026-04-12" },
  { id: "spain", round: 5, name: "Spanish GP", circuit: "Jerez", country: "Spain", flag: "🇪🇸", sprintDate: "2026-04-25", raceDate: "2026-04-26" },
  { id: "france", round: 6, name: "French GP", circuit: "Le Mans", country: "France", flag: "🇫🇷", sprintDate: "2026-05-09", raceDate: "2026-05-10" },
  { id: "catalonia", round: 7, name: "Catalan GP", circuit: "Barcelona", country: "Spain", flag: "🇪🇸", sprintDate: "2026-05-16", raceDate: "2026-05-17" },
  { id: "italy", round: 8, name: "Italian GP", circuit: "Mugello", country: "Italy", flag: "🇮🇹", sprintDate: "2026-05-30", raceDate: "2026-05-31" },
  { id: "hungary", round: 9, name: "Hungarian GP", circuit: "Balaton Park", country: "Hungary", flag: "🇭🇺", sprintDate: "2026-06-06", raceDate: "2026-06-07" },
  { id: "czech", round: 10, name: "Czech GP", circuit: "Brno", country: "Czech Republic", flag: "🇨🇿", sprintDate: "2026-06-20", raceDate: "2026-06-21" },
  { id: "netherlands", round: 11, name: "Dutch GP", circuit: "Assen", country: "Netherlands", flag: "🇳🇱", sprintDate: "2026-06-27", raceDate: "2026-06-28" },
  { id: "germany", round: 12, name: "German GP", circuit: "Sachsenring", country: "Germany", flag: "🇩🇪", sprintDate: "2026-07-11", raceDate: "2026-07-12" },
  { id: "austria", round: 13, name: "Austrian GP", circuit: "Red Bull Ring", country: "Austria", flag: "🇦🇹", sprintDate: "2026-08-15", raceDate: "2026-08-16" },
  { id: "uk", round: 14, name: "British GP", circuit: "Silverstone", country: "UK", flag: "🇬🇧", sprintDate: "2026-08-29", raceDate: "2026-08-30" },
  { id: "aragon", round: 15, name: "Aragón GP", circuit: "MotorLand", country: "Spain", flag: "🇪🇸", sprintDate: "2026-09-05", raceDate: "2026-09-06" },
  { id: "sanmarino", round: 16, name: "San Marino GP", circuit: "Misano", country: "San Marino", flag: "🇸🇲", sprintDate: "2026-09-12", raceDate: "2026-09-13" },
  { id: "india", round: 17, name: "Indian GP", circuit: "Buddh Circuit", country: "India", flag: "🇮🇳", sprintDate: "2026-09-26", raceDate: "2026-09-27" },
  { id: "japan", round: 18, name: "Japanese GP", circuit: "Motegi", country: "Japan", flag: "🇯🇵", sprintDate: "2026-10-03", raceDate: "2026-10-04" },
  { id: "indonesia", round: 19, name: "Indonesian GP", circuit: "Mandalika", country: "Indonesia", flag: "🇮🇩", sprintDate: "2026-10-17", raceDate: "2026-10-18" },
  { id: "australia", round: 20, name: "Australian GP", circuit: "Phillip Island", country: "Australia", flag: "🇦🇺", sprintDate: "2026-10-24", raceDate: "2026-10-25" },
  { id: "malaysia", round: 21, name: "Malaysian GP", circuit: "Sepang", country: "Malaysia", flag: "🇲🇾", sprintDate: "2026-11-07", raceDate: "2026-11-08" },
  { id: "valencia", round: 22, name: "Valencia GP", circuit: "Ricardo Tormo", country: "Spain", flag: "🇪🇸", sprintDate: "2026-11-21", raceDate: "2026-11-22" },
];

// ---------- Storage Helpers ----------

export function getRiders(): Rider[] {
  const data = localStorage.getItem(RIDERS_KEY);
  if (data) return JSON.parse(data);
  localStorage.setItem(RIDERS_KEY, JSON.stringify(DEFAULT_RIDERS));
  return [...DEFAULT_RIDERS];
}

export function saveRiders(riders: Rider[]) {
  localStorage.setItem(RIDERS_KEY, JSON.stringify(riders));
}

export function getCalendar(): GrandPrix[] {
  const data = localStorage.getItem(CALENDAR_KEY);
  if (data) return JSON.parse(data);
  localStorage.setItem(CALENDAR_KEY, JSON.stringify(DEFAULT_CALENDAR));
  return [...DEFAULT_CALENDAR];
}

export function saveCalendar(calendar: GrandPrix[]) {
  localStorage.setItem(CALENDAR_KEY, JSON.stringify(calendar));
}

export function getPhases(): Record<string, GPPhase> {
  const data = localStorage.getItem(PHASES_KEY);
  if (data) return JSON.parse(data);
  const defaults: Record<string, GPPhase> = {};
  DEFAULT_CALENDAR.forEach(gp => { defaults[gp.id] = "upcoming"; });
  localStorage.setItem(PHASES_KEY, JSON.stringify(defaults));
  return defaults;
}

export function setPhase(gpId: string, phase: GPPhase) {
  const phases = getPhases();
  phases[gpId] = phase;
  localStorage.setItem(PHASES_KEY, JSON.stringify(phases));
}

export function saveAllPhases(phases: Record<string, GPPhase>) {
  localStorage.setItem(PHASES_KEY, JSON.stringify(phases));
}

export function getPredictions(): Prediction[] {
  const data = localStorage.getItem(PREDICTIONS_KEY);
  return data ? JSON.parse(data) : [];
}

export function savePrediction(pred: Prediction) {
  const all = getPredictions();
  const idx = all.findIndex(p => p.user === pred.user && p.gpId === pred.gpId && p.type === pred.type);
  if (idx >= 0) all[idx] = pred;
  else all.push(pred);
  localStorage.setItem(PREDICTIONS_KEY, JSON.stringify(all));
}

export function getResults(): OfficialResult[] {
  const data = localStorage.getItem(RESULTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveResult(result: OfficialResult) {
  const all = getResults();
  const idx = all.findIndex(r => r.gpId === result.gpId && r.type === result.type);
  if (idx >= 0) all[idx] = result;
  else all.push(result);
  localStorage.setItem(RESULTS_KEY, JSON.stringify(all));
}

export function getRiderByNumber(num: number): Rider | undefined {
  return getRiders().find(r => r.number === num);
}

export function calculateScore(prediction: [number, number, number], result: [number, number, number], scoring: Record<number, number>): number {
  let score = 0;
  prediction.forEach((rider, i) => {
    if (rider === result[i]) {
      score += scoring[i + 1] || 0;
    }
  });
  return score;
}

export function getGPScores(gpId: string): { jorge: { sprint: number; race: number }; alex: { sprint: number; race: number } } {
  const preds = getPredictions();
  const results = getResults();
  const sprintResult = results.find(r => r.gpId === gpId && r.type === "sprint");
  const raceResult = results.find(r => r.gpId === gpId && r.type === "race");

  const calc = (user: "Jorge" | "Alex") => {
    const sprintPred = preds.find(p => p.user === user && p.gpId === gpId && p.type === "sprint");
    const racePred = preds.find(p => p.user === user && p.gpId === gpId && p.type === "race");
    return {
      sprint: sprintPred && sprintResult ? calculateScore(sprintPred.podium, sprintResult.podium, SPRINT_SCORING) : 0,
      race: racePred && raceResult ? calculateScore(racePred.podium, raceResult.podium, RACE_SCORING) : 0,
    };
  };

  return { jorge: calc("Jorge"), alex: calc("Alex") };
}

export function getTotalScores(): { jorge: number; alex: number } {
  const calendar = getCalendar();
  let jorge = 0, alex = 0;
  calendar.forEach(gp => {
    const scores = getGPScores(gp.id);
    jorge += scores.jorge.sprint + scores.jorge.race;
    alex += scores.alex.sprint + scores.alex.race;
  });
  return { jorge, alex };
}

export function getCurrentGP(): GrandPrix | null {
  const calendar = getCalendar();
  const phases = getPhases();
  // Find the first GP that isn't completed
  const active = calendar.find(gp => phases[gp.id] !== "completed");
  return active || null;
}

export function recalculateAllScores() {
  // Scores are calculated on-the-fly, nothing to persist
  // This function exists for future use
}
