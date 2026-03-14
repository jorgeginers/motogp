import { motion } from "framer-motion";

interface HeroHeaderProps {
  subtitle?: string;
}

export default function HeroHeader({ subtitle }: HeroHeaderProps) {
  return (
    <div className="relative overflow-hidden">
      <div className="accent-line w-full" />
      <div className="bg-gradient-to-b from-[#0f0f0f] to-background px-5 pt-8 pb-6">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="flex items-center gap-2">
            <div className="w-1 h-6 gradient-racing rounded-sm" />
            <span className="font-display font-900 text-2xl uppercase tracking-[0.08em] text-white">MotoGP</span>
            <span className="font-display text-2xl uppercase tracking-[0.08em] text-white font-400">Picks</span>
          </div>
          {subtitle && (
            <p className="text-[9px] font-body font-600 uppercase tracking-[0.3em] text-muted-foreground">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
      <div className="h-px bg-border" />
    </div>
  );
}
