import { Link } from "wouter";
import { Shield, BarChart3, Users, ExternalLink, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                System Operational
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"
              >
                Manage Server <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Reputation & Trust
                </span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
              >
                The advanced reputation system for modern Discord communities. 
                Track Notoriety, Heat, and Citizen Rep with automated moderation tools.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link href="/leaderboard">
                  <div className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center">
                    <BarChart3 className="w-5 h-5" />
                    View Leaderboard
                  </div>
                </Link>
                <Link href="/search">
                  <div className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-foreground font-semibold transition-all flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center">
                    <Users className="w-5 h-5" />
                    Check User Stats
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Background Grid */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        </section>

        {/* Features Grid */}
        <section className="py-20 border-t border-white/5 bg-black/20">
          <div className="container mx-auto px-4">
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <motion.div variants={item} className="p-8 rounded-2xl bg-card/50 border border-white/5 hover:border-primary/20 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--notoriety))]/10 flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-[hsl(var(--notoriety))]" />
                </div>
                <h3 className="text-xl font-bold mb-3">Notoriety System</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Track negative interactions and automatically flag problematic users based on their behavior patterns.
                </p>
              </motion.div>

              <motion.div variants={item} className="p-8 rounded-2xl bg-card/50 border border-white/5 hover:border-primary/20 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--citizen))]/10 flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-[hsl(var(--citizen))]" />
                </div>
                <h3 className="text-xl font-bold mb-3">Citizen Score</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Reward helpful community members with reputation points that unlock special privileges and roles.
                </p>
              </motion.div>

              <motion.div variants={item} className="p-8 rounded-2xl bg-card/50 border border-white/5 hover:border-primary/20 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--heat))]/10 flex items-center justify-center mb-6">
                  <BarChart3 className="w-6 h-6 text-[hsl(var(--heat))]" />
                </div>
                <h3 className="text-xl font-bold mb-3">Heat Tracking</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Monitor rapid-fire activity spikes and prevent raids before they disrupt your community.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
