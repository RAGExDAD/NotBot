import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { useLeaderboard } from "@/hooks/use-reputation";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Flame, ShieldAlert, Award, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type MetricType = 'notoriety' | 'heat' | 'citizenRep';

const metrics: { id: MetricType; label: string; icon: any; color: string; desc: string }[] = [
  { 
    id: 'citizenRep', 
    label: 'Citizen Rep', 
    icon: Award, 
    color: 'text-[hsl(var(--citizen))]',
    desc: 'Top trusted members of the community'
  },
  { 
    id: 'notoriety', 
    label: 'Notoriety', 
    icon: ShieldAlert, 
    color: 'text-[hsl(var(--notoriety))]',
    desc: 'Users with high infamy levels'
  },
  { 
    id: 'heat', 
    label: 'Heat Level', 
    icon: Flame, 
    color: 'text-[hsl(var(--heat))]',
    desc: 'Currently active and intense users'
  },
];

export default function Leaderboard() {
  const [activeMetric, setActiveMetric] = useState<MetricType>('citizenRep');
  const { data, isLoading, isError } = useLeaderboard(activeMetric, 50);

  const activeMetricData = metrics.find(m => m.id === activeMetric);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-display font-bold mb-2">Global Rankings</h1>
            <p className="text-muted-foreground">Live data from the reputation system network.</p>
          </div>
          
          <div className="flex p-1 rounded-xl bg-card border border-white/5">
            {metrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => setActiveMetric(metric.id)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
                  activeMetric === metric.id
                    ? "bg-white/10 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                <metric.icon className={cn("w-4 h-4", activeMetric === metric.id && metric.color)} />
                {metric.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          {/* Header Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-card to-card/50 border border-white/5">
            <div className="flex items-center gap-4">
              <div className={cn("p-3 rounded-xl bg-white/5 border border-white/5", activeMetricData?.color)}>
                {activeMetricData && <activeMetricData.icon className="w-6 h-6" />}
              </div>
              <div>
                <h2 className="text-xl font-bold">{activeMetricData?.label} Leaderboard</h2>
                <p className="text-muted-foreground text-sm">{activeMetricData?.desc}</p>
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="rounded-2xl border border-white/5 bg-card/30 backdrop-blur-sm overflow-hidden">
            {isLoading ? (
              <div className="p-20 text-center">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground animate-pulse">Synchronizing database...</p>
              </div>
            ) : isError ? (
              <div className="p-20 text-center text-destructive">
                <AlertCircle className="w-8 h-8 mx-auto mb-4" />
                <p>Failed to load leaderboard data</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/[0.02]">
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider w-24">Rank</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">User</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider w-40">Score</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider w-48 hidden md:table-cell">Last Active</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <AnimatePresence mode="wait">
                      {data?.entries.map((entry, index) => (
                        <motion.tr 
                          key={`${activeMetric}-${entry.userId}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ delay: index * 0.05 }}
                          className="group hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm",
                              index === 0 ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/30" :
                              index === 1 ? "bg-zinc-400/20 text-zinc-400 border border-zinc-400/30" :
                              index === 2 ? "bg-amber-700/20 text-amber-700 border border-amber-700/30" :
                              "bg-white/5 text-muted-foreground"
                            )}>
                              {index < 3 ? <Trophy className="w-4 h-4" /> : `#${index + 1}`}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent opacity-80" />
                              <span className="font-mono text-sm text-foreground/90">{entry.userId}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <span className={cn(
                              "font-display font-bold text-lg",
                              activeMetric === 'notoriety' && "text-[hsl(var(--notoriety))]",
                              activeMetric === 'heat' && "text-[hsl(var(--heat))]",
                              activeMetric === 'citizenRep' && "text-[hsl(var(--citizen))]",
                            )}>
                              {activeMetric === 'notoriety' ? entry.notoriety :
                               activeMetric === 'heat' ? entry.heat : 
                               entry.citizenRep}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-muted-foreground hidden md:table-cell">
                            {new Date(entry.lastUpdated || "").toLocaleDateString()}
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                    
                    {data?.entries.length === 0 && (
                      <tr>
                        <td colSpan={4} className="p-12 text-center text-muted-foreground">
                          No records found for this metric yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
