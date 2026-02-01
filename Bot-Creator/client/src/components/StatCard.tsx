import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  color: "red" | "orange" | "blue";
  className?: string;
}

const colorMap = {
  red: "text-[hsl(var(--notoriety))] bg-[hsl(var(--notoriety))]/10 border-[hsl(var(--notoriety))]/20",
  orange: "text-[hsl(var(--heat))] bg-[hsl(var(--heat))]/10 border-[hsl(var(--heat))]/20",
  blue: "text-[hsl(var(--citizen))] bg-[hsl(var(--citizen))]/10 border-[hsl(var(--citizen))]/20",
};

export function StatCard({ label, value, icon: Icon, color, className }: StatCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative overflow-hidden rounded-xl border p-6 glass-panel transition-all hover:scale-[1.02]",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1 font-display uppercase tracking-wider">
            {label}
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold font-display tracking-tight text-foreground">
              {value.toLocaleString()}
            </h3>
          </div>
        </div>
        <div className={cn("p-3 rounded-lg border", colorMap[color])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      {/* Ambient Glow */}
      <div 
        className={cn(
          "absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-20 pointer-events-none",
          color === "red" && "bg-[hsl(var(--notoriety))]",
          color === "orange" && "bg-[hsl(var(--heat))]",
          color === "blue" && "bg-[hsl(var(--citizen))]"
        )} 
      />
    </motion.div>
  );
}
