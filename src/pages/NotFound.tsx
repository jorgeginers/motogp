import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center">
        <div className="accent-line w-16 mx-auto mb-6" />
        <h1 className="font-display font-900 text-7xl uppercase text-gradient-racing mb-2">404</h1>
        <p className="font-display font-700 uppercase tracking-[0.2em] text-muted-foreground text-sm mb-6">Page not found</p>
        <button onClick={() => navigate("/")}
          className="gradient-racing text-white font-display font-800 uppercase tracking-[0.12em] text-sm py-3 px-8 rounded-sm shadow-racing">
          Back to Home
        </button>
      </div>
    </div>
  );
}
