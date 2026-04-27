import { ArrowRight, CheckCircle2, Zap, Shield, BarChart3 } from 'lucide-react';
import { useState } from 'react';

export function Hero() {
  const [chartYear, setChartYear] = useState('thisYear');
  
  const chartDataThisYear = [40, 70, 45, 90, 65, 85, 100, 75, 50, 80, 60, 95];
  const chartDataLastYear = [30, 50, 40, 70, 60, 65, 80, 55, 45, 60, 50, 75];
  const currentChartData = chartYear === 'thisYear' ? chartDataThisYear : chartDataLastYear;

  return (
    <section className="pt-32 pb-20 px-6 bg-background relative overflow-hidden text-foreground">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full mb-6 border border-border">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold">The Future of Accounting is Here</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
            Meet your new{' '}
            <span className="text-accent">
              AI Accountant
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Get out of the weeds and into the books. AI Accountant reads every transaction in plain English and gets your accounting done in <span className="font-bold text-foreground">minutes, not hours.</span>
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="px-8 py-4 bg-accent text-accent-foreground rounded-full hover:opacity-90 hover:scale-105 transition-all duration-300 inline-flex items-center gap-2 group font-bold text-lg shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
            <button className="px-8 py-4 bg-card border border-border text-card-foreground rounded-full hover:border-primary hover:text-primary transition-all duration-300 font-semibold text-lg shadow-sm">
              Watch Demo
            </button>
          </div>

          {/* Trust info */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              No credit card required
            </span>
            <span className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              14-day free trial
            </span>
            <span className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              Cancel anytime
            </span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="relative bg-[#0a0a0a] rounded-2xl shadow-2xl border border-white/10 group hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] transition-all duration-500 overflow-hidden mt-12 ring-1 ring-white/5">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>

          {/* MacOS style header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40 backdrop-blur-md relative z-20">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/90 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/90 border border-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/90 border border-green-500/50"></div>
            </div>
            <div className="hidden md:flex h-7 w-64 bg-white/5 rounded-md border border-white/10 items-center px-3">
               <div className="w-3 h-3 rounded-full border-2 border-white/30 mr-2"></div>
               <div className="w-16 h-2 bg-white/10 rounded-full"></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-white/10"></div>
              <div className="w-7 h-7 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold shadow-lg">AI</div>
            </div>
          </div>

          <div className="p-6 md:p-8 bg-gradient-to-b from-black/40 to-black/80 relative z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Financial Overview</h3>
                <p className="text-sm text-white/50 mt-1">Real-time AI analysis & categorization</p>
              </div>
              <button className="px-5 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-lg hover:bg-white/90 transition-colors shadow-lg flex items-center gap-2">
                Download Report
              </button>
            </div>

            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
              <div className="bg-white/5 rounded-2xl p-5 border border-white/10 relative overflow-hidden group-hover:border-accent/30 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <span className="text-xs text-white/60 font-semibold uppercase tracking-wider">Current Balance</span>
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-accent text-sm font-bold">£</span>
                  </div>
                </div>
                <p className="text-3xl font-bold text-white relative z-10">£124,540</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-accent font-semibold relative z-10">
                  <ArrowRight className="w-3 h-3 -rotate-45" />
                  <span>+14.5% vs last month</span>
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-5 border border-white/10 relative overflow-hidden group-hover:border-blue-500/30 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <span className="text-xs text-white/60 font-semibold uppercase tracking-wider">Transactions</span>
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-blue-400" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-white relative z-10">3,247</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-white/50 font-medium relative z-10">
                  <span>Last 30 days processed</span>
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-5 border border-white/10 relative overflow-hidden group-hover:border-green-500/30 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <span className="text-xs text-white/60 font-semibold uppercase tracking-wider">AI Accuracy</span>
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-green-400" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-white relative z-10">99.8%</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-green-400 font-semibold relative z-10">
                  <Zap className="w-3 h-3" />
                  <span>Fully Automated</span>
                </div>
              </div>
            </div>

            {/* Main Graph Area and Side Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col justify-between group-hover:border-white/20 transition-colors">
                <div className="flex justify-between items-center mb-8">
                  <h4 className="text-sm font-semibold text-white/80 uppercase tracking-wider">Cash Flow Analysis</h4>
                  <div className="flex gap-2 text-xs font-medium bg-black/40 p-1 rounded-lg border border-white/10">
                    <button 
                      onClick={() => setChartYear('thisYear')}
                      className={`px-3 py-1 rounded-md transition-all ${chartYear === 'thisYear' ? 'bg-white/10 text-white shadow-sm' : 'text-white/50 hover:text-white'}`}
                    >
                      This Year
                    </button>
                    <button 
                      onClick={() => setChartYear('lastYear')}
                      className={`px-3 py-1 rounded-md transition-all ${chartYear === 'lastYear' ? 'bg-white/10 text-white shadow-sm' : 'text-white/50 hover:text-white'}`}
                    >
                      Last Year
                    </button>
                  </div>
                </div>
                
                {/* CSS Bar Chart Simulation */}
                <div className="flex items-end gap-3 h-48 mt-auto">
                  {currentChartData.map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end gap-2 group/bar cursor-pointer h-full">
                      <div 
                        className="w-full bg-accent/30 rounded-t-sm group-hover/bar:bg-accent transition-all duration-300 relative"
                        style={{ height: `${height}%` }}
                      >
                         <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-xs py-1 px-2 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity font-bold shadow-lg pointer-events-none z-50">
                            £{height}k
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-[10px] text-white/40 font-semibold uppercase tracking-widest border-t border-white/10 pt-4">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                </div>
              </div>

              <div className="flex flex-col gap-5">
                {[
                  { label: 'Pending Invoices', amount: '£14,230', status: 'Action Required', alert: true },
                  { label: 'Tax Estimation', amount: '£32,540', status: 'Safe Reserve', alert: false },
                ].map((item, index) => (
                  <div key={index} className={`flex-1 rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-center relative overflow-hidden ${item.alert ? 'bg-primary text-primary-foreground border-transparent shadow-[0_0_20px_rgba(255,255,255,0.1)] scale-[1.02]' : 'bg-white/5 text-white border-white/10 hover:border-accent/50'}`}>
                    {item.alert && <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -mr-10 -mt-10"></div>}
                    <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${item.alert ? 'opacity-80 text-primary-foreground' : 'text-white/50'}`}>{item.label}</p>
                    <p className="text-3xl font-bold mb-4 relative z-10">{item.amount}</p>
                    <div className="flex justify-between items-center relative z-10 mt-auto">
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full inline-block uppercase tracking-wider ${item.alert ? 'bg-black/10 text-black' : 'bg-white/10 text-white'}`}>
                        {item.status}
                      </span>
                      {item.alert && <ArrowRight className="w-5 h-5 opacity-70" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}