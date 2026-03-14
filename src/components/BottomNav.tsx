import { useLocation, useNavigate } from "react-router-dom";
import { Home, Zap, Flag, Trophy, BookOpen } from "lucide-react";

const NAV_ITEMS = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/sprint", icon: Zap, label: "Sprint" },
  { path: "/race", icon: Flag, label: "Race" },
  { path: "/leaderboard", icon: Trophy, label: "Ranking" },
  { path: "/history", icon: BookOpen, label: "History" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/admin") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0d0d0d] border-t border-border">
      <div className="flex max-w-lg mx-auto">
        {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex-1 flex flex-col items-center py-2.5 gap-1 transition-all relative ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 gradient-racing rounded-b-sm" />
              )}
              <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className={`text-[9px] font-display font-700 uppercase tracking-[0.1em] ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
