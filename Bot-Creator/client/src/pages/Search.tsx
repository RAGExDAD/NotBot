import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { useUserReputation } from "@/hooks/use-reputation";
import { StatCard } from "@/components/StatCard";
import { Search as SearchIcon, ShieldAlert, Award, Flame, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Search() {
  const [searchInput, setSearchInput] = useState("");
  const [userId, setUserId] = useState("");

  const { data: user, isLoading, error, isError } = useUserReputation(userId);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setUserId(searchInput.trim());
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto mb-16 text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Investigate User</h1>
          <p className="text-muted-foreground mb-8">
            Enter a Discord User ID to retrieve their full reputation dossier and history.
          </p>

          <form onSubmit={handleSearch} className="relative">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
              <div className="relative flex items-center bg-background rounded-xl">
                <SearchIcon className="absolute left-4 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Enter Discord User ID..."
                  className="w-full bg-card border-none rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
                <button
                  type="submit"
                  className="absolute right-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-sm font-semibold transition-colors"
                >
                  Analyze
                </button>
              </div>
            </div>
          </form>
        </div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center py-20"
            >
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            </motion.div>
          ) : isError ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto p-6 rounded-xl bg-destructive/10 border border-destructive/20 text-center"
            >
              <AlertCircle className="w-10 h-10 text-destructive mx-auto mb-3" />
              <h3 className="text-lg font-bold text-destructive mb-1">Search Failed</h3>
              <p className="text-muted-foreground">
                {error instanceof Error ? error.message : "Could not find reputation data for this user ID."}
              </p>
            </motion.div>
          ) : user ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard
                  label="Notoriety"
                  value={user.notoriety}
                  icon={ShieldAlert}
                  color="red"
                />
                <StatCard
                  label="Heat Level"
                  value={user.heat}
                  icon={Flame}
                  color="orange"
                />
                <StatCard
                  label="Citizen Rep"
                  value={user.citizenRep}
                  icon={Award}
                  color="blue"
                />
              </div>

              <div className="bg-card rounded-2xl border border-white/5 p-8">
                <h3 className="text-xl font-bold mb-6 font-display">User Metadata</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                  <div>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider block mb-1">User ID</span>
                    <span className="font-mono text-lg">{user.userId}</span>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider block mb-1">Guild ID</span>
                    <span className="font-mono text-lg">{user.guildId}</span>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider block mb-1">Last Updated</span>
                    <span className="text-lg">
                      {user.lastUpdated ? new Date(user.lastUpdated).toLocaleString() : 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider block mb-1">Moderator Action</span>
                    <span className="text-lg">{user.moderatorId ? 'Manual Intervention' : 'Automated'}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </div>
  );
}
