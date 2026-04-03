import { useState, useEffect, useRef } from 'react';
import './App.css';
import { 
  teams, players, matches, news, topScorers, topAssists, 
  cleanSheets, liveMatch, liveMatchStats, getTeamMatches 
} from '@/data/leagueData';
import type { Team, ViewType } from '@/types';
import { 
  Trophy, BarChart3, Search, Menu, X, 
  ChevronRight, MapPin, User, Shield,
  TrendingUp, Activity, Zap, Target
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [playerFilter, setPlayerFilter] = useState('all');
  const [playerSort, setPlayerSort] = useState<'goals' | 'assists' | 'appearances'>('goals');
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero entrance animation
    const hero = heroRef.current;
    if (hero) {
      hero.style.opacity = '1';
    }
  }, []);

  const handleTeamClick = (team: Team) => {
    setSelectedTeam(team);
  };

  const filteredPlayers = players
    .filter(p => playerFilter === 'all' || p.team === playerFilter)
    .sort((a, b) => b[playerSort] - a[playerSort]);

  const searchResults = searchQuery.length > 2 ? {
    teams: teams.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase())),
    players: players.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())),
    matches: matches.filter(m => 
      m.homeTeam.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.awayTeam.toLowerCase().includes(searchQuery.toLowerCase())
    )
  } : null;

  const renderFormIndicator = (form: ('W' | 'D' | 'L')[]) => {
    if (form.length === 0) {
      return <span className="text-gray-600">—</span>;
    }
    return (
      <div className="flex gap-1">
        {form.map((result, i) => (
          <span 
            key={i} 
            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold
              ${result === 'W' ? 'bg-emerald-500 text-black' : 
                result === 'D' ? 'bg-gray-500 text-white' : 'bg-red-500 text-white'}`}
          >
            {result}
          </span>
        ))}
      </div>
    );
  };

  // Navigation Component
  const Navigation = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal/90 backdrop-blur-md border-b border-white/5">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setCurrentView('home')}
              className="font-display font-bold text-xl text-white tracking-tight"
            >
              SAFWA <span className="text-emerald-500">PRO</span> LEAGUE
            </button>
            <div className="hidden md:flex items-center gap-6">
              {[
                { label: 'Standings', view: 'standings' as ViewType },
                { label: 'Fixtures', view: 'fixtures' as ViewType },
                { label: 'Players', view: 'players' as ViewType },
                { label: 'Statistics', view: 'stats' as ViewType },
              ].map((item) => (
                <button
                  key={item.view}
                  onClick={() => setCurrentView(item.view)}
                  className={`text-sm font-medium transition-colors ${
                    currentView === item.view ? 'text-emerald-500' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-charcoal border-t border-white/5">
          <div className="px-4 py-4 space-y-2">
            {[
              { label: 'Standings', view: 'standings' as ViewType },
              { label: 'Fixtures', view: 'fixtures' as ViewType },
              { label: 'Players', view: 'players' as ViewType },
              { label: 'Statistics', view: 'stats' as ViewType },
            ].map((item) => (
              <button
                key={item.view}
                onClick={() => {
                  setCurrentView(item.view);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );

  // Hero Section
  const HeroSection = () => (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ opacity: 0, transition: 'opacity 1s ease-out' }}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(/hero_match.jpg)',
          transform: 'scale(1.08)'
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, rgba(11,13,16,0.95) 0%, rgba(11,13,16,0.7) 50%, rgba(11,13,16,0.4) 100%)'
        }}
      />
      
      <div className="relative z-10 container-max mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-micro text-emerald-500">MATCHWEEK 1 — FEATURED</span>
            <h1 className="font-display font-bold text-hero text-white">
              Al Hilal <span className="text-emerald-500">vs</span> Al Nassr
            </h1>
            <p className="text-lg text-gray-400 max-w-md">
              The new season kicks off with a blockbuster clash. Kickoff at 20:30.
            </p>
            <div className="flex gap-4">
              <button className="btn-primary">Buy Tickets</button>
              <button 
                onClick={() => setCurrentView('fixtures')}
                className="btn-secondary"
              >
                Match Preview
              </button>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <div className="card-surface p-6 space-y-4 backdrop-blur-sm bg-[#161A20]/80">
              <h3 className="font-display font-semibold text-lg text-white">Match Info</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  <span>NHIA Ground Riyadh</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <User className="w-5 h-5 text-emerald-500" />
                  <span>Referee: TBD</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Activity className="w-5 h-5 text-emerald-500" />
                  <span>Season Opener</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Live in</span>
                  <span className="font-display font-bold text-emerald-500">02:14:33</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Standings Section
  const StandingsSection = () => (
    <section className="section-padding bg-charcoal">
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Table */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-micro text-emerald-500">SEASON 2024-25</span>
              <h2 className="font-display font-bold text-h2 text-white mt-2">League Standings</h2>
              <p className="text-gray-400 mt-2">
                A new season begins. All teams start equal - who will rise to the top?
              </p>
            </div>
            
            <div className="card-surface overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-4 py-3 text-left text-micro text-gray-500">POS</th>
                      <th className="px-4 py-3 text-left text-micro text-gray-500">TEAM</th>
                      <th className="px-4 py-3 text-center text-micro text-gray-500">MP</th>
                      <th className="px-4 py-3 text-center text-micro text-gray-500 hidden sm:table-cell">W</th>
                      <th className="px-4 py-3 text-center text-micro text-gray-500 hidden sm:table-cell">D</th>
                      <th className="px-4 py-3 text-center text-micro text-gray-500 hidden sm:table-cell">L</th>
                      <th className="px-4 py-3 text-center text-micro text-gray-500 hidden md:table-cell">GD</th>
                      <th className="px-4 py-3 text-center text-micro text-gray-500">FORM</th>
                      <th className="px-4 py-3 text-center text-micro text-gray-500">PTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teams.map((team, index) => (
                      <tr 
                        key={team.id}
                        onClick={() => handleTeamClick(team)}
                        className={`border-b border-white/5 cursor-pointer transition-all hover:bg-white/5
                          ${index < 2 ? 'promotion-glow' : ''}
                          ${index >= teams.length - 2 ? 'relegation-glow' : ''}
                        `}
                      >
                        <td className="px-4 py-3">
                          <span className={`font-display font-bold tabular-nums
                            ${index < 2 ? 'text-emerald-500' : index >= teams.length - 2 ? 'text-red-500' : 'text-white'}
                          `}>
                            {team.position}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={team.logo} alt={team.name} className="w-8 h-8 object-contain" />
                            <span className="font-medium text-white hidden sm:inline">{team.name}</span>
                            <span className="font-medium text-white sm:hidden">{team.shortName}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center tabular-nums text-gray-400">{team.played}</td>
                        <td className="px-4 py-3 text-center tabular-nums text-gray-400 hidden sm:table-cell">{team.won}</td>
                        <td className="px-4 py-3 text-center tabular-nums text-gray-400 hidden sm:table-cell">{team.drawn}</td>
                        <td className="px-4 py-3 text-center tabular-nums text-gray-400 hidden sm:table-cell">{team.lost}</td>
                        <td className="px-4 py-3 text-center tabular-nums text-gray-400 hidden md:table-cell">
                          {team.gd > 0 ? `+${team.gd}` : team.gd}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center">
                            {renderFormIndicator(team.form)}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="font-display font-bold text-lg tabular-nums text-white">{team.points}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="flex gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-gray-400">Final Match (Top 2)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-gray-400">Relegation (Bottom 2)</span>
              </div>
            </div>
          </div>
          
          {/* Sidebar Widgets */}
          <div className="space-y-6">
            {/* Top Scorers */}
            <div className="card-surface p-5">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-5 h-5 text-gold-500" />
                <h3 className="font-display font-semibold text-white">Golden Boot</h3>
              </div>
              <div className="space-y-3">
                {topScorers.slice(0, 5).map((player, i) => (
                  <div key={player.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-gray-500 w-4">{i + 1}</span>
                      <div>
                        <p className="text-sm font-medium text-white">{player.name}</p>
                        <p className="text-xs text-gray-500">{player.team}</p>
                      </div>
                    </div>
                    <span className="font-display font-bold text-emerald-500">{player.goals}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Top Assists */}
            <div className="card-surface p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                <h3 className="font-display font-semibold text-white">Playmaker</h3>
              </div>
              <div className="space-y-3">
                {topAssists.slice(0, 5).map((player, i) => (
                  <div key={player.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-gray-500 w-4">{i + 1}</span>
                      <div>
                        <p className="text-sm font-medium text-white">{player.name}</p>
                        <p className="text-xs text-gray-500">{player.team}</p>
                      </div>
                    </div>
                    <span className="font-display font-bold text-emerald-500">{player.assists}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Clean Sheets */}
            <div className="card-surface p-5">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-blue-500" />
                <h3 className="font-display font-semibold text-white">Clean Sheets</h3>
              </div>
              <div className="space-y-3">
                {cleanSheets.slice(0, 5).map((player, i) => (
                  <div key={player.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-gray-500 w-4">{i + 1}</span>
                      <div>
                        <p className="text-sm font-medium text-white">{player.name}</p>
                        <p className="text-xs text-gray-500">{player.team}</p>
                      </div>
                    </div>
                    <span className="font-display font-bold text-emerald-500">{player.cleanSheets}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Featured Match Section
  const FeaturedMatchSection = () => (
    <section className="section-padding bg-charcoal-light">
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] lg:h-[500px] rounded-xl overflow-hidden">
            <img 
              src="/preview_match.jpg" 
              alt="Featured Match" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
          </div>
          
          <div className="space-y-6">
            <span className="text-micro text-emerald-500">UP NEXT</span>
            <h2 className="font-display font-bold text-h2 text-white">
              Al Ahli <span className="text-emerald-500">vs</span> Al Ittihad
            </h2>
            <p className="text-gray-400 text-lg">
              The Jeddah derby kicks off the new season. Both teams eager to start with a win.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-emerald-500" />
                <span>NHIA Ground Jeddah</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Target className="w-5 h-5 text-emerald-500" />
                <span>Matchweek 1 - Season Opener</span>
              </div>
            </div>
            
            <button 
              onClick={() => setCurrentView('fixtures')}
              className="btn-primary inline-flex items-center gap-2"
            >
              Watch Preview
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  // Club Spotlight Section
  const ClubSpotlightSection = () => (
    <section className="section-padding bg-charcoal">
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-0 items-stretch">
          <div className="relative h-[400px] lg:h-auto rounded-l-xl overflow-hidden">
            <img 
              src="/club_spotlight.jpg" 
              alt="Club Spotlight" 
              className="w-full h-full object-cover"
            />
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(11,13,16,0.8) 100%)'
              }}
            />
          </div>
          
          <div className="card-surface rounded-l-none p-8 lg:p-12 space-y-6">
            <span className="text-micro text-emerald-500">CLUB FOCUS</span>
            <h2 className="font-display font-bold text-h2 text-white">Al Nassr</h2>
            <p className="text-gray-400 text-lg">
              A star-studded squad ready for the new season. With Cristiano Ronaldo leading the attack, expectations are high.
            </p>
            
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 bg-white/5 rounded-lg">
                <p className="font-display font-bold text-2xl text-emerald-500">0</p>
                <p className="text-xs text-gray-500 mt-1">Matches Played</p>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-lg">
                <p className="font-display font-bold text-2xl text-emerald-500">0</p>
                <p className="text-xs text-gray-500 mt-1">Points</p>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-lg">
                <p className="font-display font-bold text-2xl text-emerald-500">—</p>
                <p className="text-xs text-gray-500 mt-1">Position</p>
              </div>
            </div>
            
            <button 
              onClick={() => handleTeamClick(teams[1])}
              className="btn-secondary inline-flex items-center gap-2"
            >
              Squad & Stats
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  // Schedule Section
  const ScheduleSection = () => (
    <section className="section-padding bg-charcoal-light">
      <div className="container-max mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-h2 text-white">Matchweek 1 Schedule</h2>
          <p className="text-gray-400 mt-2">Kickoff times in local (AST).</p>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-3">
          {matches.filter(m => m.matchweek === 1).map((match) => (
            <div 
              key={match.id}
              className="card-surface p-4 hover-lift cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <span className="text-micro text-gray-500 w-16">{match.time}</span>
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex items-center gap-2 flex-1 justify-end">
                      <span className="font-medium text-white hidden sm:inline">{match.homeTeam}</span>
                      <img src={match.homeTeamLogo} alt={match.homeTeam} className="w-8 h-8 object-contain" />
                    </div>
                    <span className="font-display font-bold text-lg text-emerald-500 px-4">
                      {match.status === 'finished' ? `${match.homeScore} - ${match.awayScore}` : 
                       match.status === 'live' ? `${match.homeScore} - ${match.awayScore}` : 'VS'}
                    </span>
                    <div className="flex items-center gap-2 flex-1">
                      <img src={match.awayTeamLogo} alt={match.awayTeam} className="w-8 h-8 object-contain" />
                      <span className="font-medium text-white hidden sm:inline">{match.awayTeam}</span>
                    </div>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{match.stadium}</span>
                </div>
                {match.status === 'live' && (
                  <span className="ml-4 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded animate-pulse">
                    LIVE
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <button 
            onClick={() => setCurrentView('fixtures')}
            className="btn-secondary inline-flex items-center gap-2"
          >
            Full Fixture List
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );

  // News Section
  const NewsSection = () => (
    <section className="section-padding bg-charcoal">
      <div className="container-max mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="font-display font-bold text-h2 text-white">Latest News</h2>
          </div>
          <button className="text-emerald-500 hover:text-emerald-400 flex items-center gap-1 text-sm font-medium">
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {news.map((item) => (
            <div 
              key={item.id}
              className="group relative h-[280px] rounded-xl overflow-hidden cursor-pointer hover-lift"
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-micro text-emerald-500">{item.category}</span>
                <h3 className="font-display font-semibold text-white mt-2 line-clamp-2 group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 mt-2">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Newsletter Section
  const NewsletterSection = () => (
    <section className="section-padding bg-charcoal-light relative overflow-hidden">
      <div className="absolute right-0 top-0 text-[15vw] font-display font-bold text-white/[0.03] leading-none select-none">
        SAFWA
      </div>
      
      <div className="container-max mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-display font-bold text-h2 text-white">Get match alerts</h2>
            <p className="text-gray-400 text-lg">
              Lineups, kickoff times, and key moments—delivered to your inbox.
            </p>
            <div className="flex gap-3">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-surface border-white/10 text-white placeholder:text-gray-500 flex-1"
              />
              <button className="btn-primary">Subscribe</button>
            </div>
            <p className="text-xs text-gray-500">Unsubscribe anytime. We never spam.</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Standings', view: 'standings' as ViewType },
              { label: 'Fixtures', view: 'fixtures' as ViewType },
              { label: 'Clubs', view: 'standings' as ViewType },
              { label: 'Stats', view: 'stats' as ViewType },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => setCurrentView(link.view)}
                className="p-4 bg-surface rounded-lg text-left hover:bg-white/5 transition-colors group"
              >
                <span className="text-gray-400 group-hover:text-emerald-500 transition-colors">
                  {link.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Stats Dashboard Section
  const StatsDashboardSection = () => (
    <section className="section-padding bg-charcoal">
      <div className="container-max mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-h2 text-white">League Stats</h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: 'Total Goals', value: '0', icon: Target },
            { label: 'Matches Played', value: '0', icon: BarChart3 },
            { label: 'Clean Sheets', value: '0', icon: Shield },
            { label: 'Season', value: '2025', icon: Zap },
          ].map((stat, i) => (
            <div key={i} className="card-surface p-6 relative overflow-hidden group hover-lift">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-emerald-400" />
              <stat.icon className="w-8 h-8 text-emerald-500 mb-4" />
              <p className="font-display font-bold text-4xl text-white">{stat.value}</p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <button 
            onClick={() => setCurrentView('stats')}
            className="btn-secondary inline-flex items-center gap-2"
          >
            Explore Stats
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-charcoal border-t border-white/5">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <p className="text-micro text-gray-500 mb-4">OFFICIAL PARTNERS</p>
          <div className="flex justify-center gap-8 opacity-50">
            {['Nike', 'Roshn', 'Saudi Aramco', 'STC', 'Al-Rajhi Bank'].map((partner) => (
              <span key={partner} className="text-gray-400 font-medium">{partner}</span>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 py-8 border-t border-white/5">
          <div>
            <h4 className="font-display font-semibold text-white mb-4">League</h4>
            <ul className="space-y-2">
              {['Standings', 'Fixtures', 'Clubs', 'Academy'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => setCurrentView(item.toLowerCase() as ViewType)}
                    className="text-gray-400 hover:text-emerald-500 transition-colors text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              {['Media', 'Downloads', 'Brand Guidelines'].map((item) => (
                <li key={item}>
                  <button className="text-gray-400 hover:text-emerald-500 transition-colors text-sm">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              {['Privacy', 'Terms', 'Accessibility'].map((item) => (
                <li key={item}>
                  <button className="text-gray-400 hover:text-emerald-500 transition-colors text-sm">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-gray-500 text-sm">
            © 2026 SAFWA PRO LEAGUE. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {['Twitter', 'Instagram', 'YouTube'].map((social) => (
              <button key={social} className="text-gray-400 hover:text-emerald-500 transition-colors text-sm">
                {social}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );

  // Full Standings View
  const FullStandingsView = () => (
    <div className="min-h-screen bg-charcoal pt-20">
      <div className="section-padding">
        <div className="container-max mx-auto">
          <h1 className="font-display font-bold text-h2 text-white mb-8">League Standings</h1>
          <div className="card-surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-4 py-4 text-left text-micro text-gray-500">POS</th>
                    <th className="px-4 py-4 text-left text-micro text-gray-500">TEAM</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">MP</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">W</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">D</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">L</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">GF</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">GA</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">GD</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">YC</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">RC</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">FORM</th>
                    <th className="px-4 py-4 text-center text-micro text-gray-500">PTS</th>
                  </tr>
                </thead>
                <tbody>
                  {teams.map((team, index) => (
                    <tr 
                      key={team.id}
                      onClick={() => handleTeamClick(team)}
                      className={`border-b border-white/5 cursor-pointer transition-all hover:bg-white/5
                        ${index < 2 ? 'promotion-glow' : ''}
                        ${index >= teams.length - 2 ? 'relegation-glow' : ''}
                      `}
                    >
                      <td className="px-4 py-4">
                        <span className={`font-display font-bold tabular-nums
                          ${index < 2 ? 'text-emerald-500' : index >= teams.length - 2 ? 'text-red-500' : 'text-white'}
                        `}>
                          {team.position}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <img src={team.logo} alt={team.name} className="w-10 h-10 object-contain" />
                          <span className="font-medium text-white">{team.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center tabular-nums text-gray-400">{team.played}</td>
                      <td className="px-4 py-4 text-center tabular-nums text-gray-400">{team.won}</td>
                      <td className="px-4 py-4 text-center tabular-nums text-gray-400">{team.drawn}</td>
                      <td className="px-4 py-4 text-center tabular-nums text-gray-400">{team.lost}</td>
                      <td className="px-4 py-4 text-center tabular-nums text-gray-400">{team.gf}</td>
                      <td className="px-4 py-4 text-center tabular-nums text-gray-400">{team.ga}</td>
                      <td className="px-4 py-4 text-center tabular-nums text-gray-400">
                        {team.gd > 0 ? `+${team.gd}` : team.gd}
                      </td>
                      <td className="px-4 py-4 text-center tabular-nums text-yellow-500">{team.yellowCards}</td>
                      <td className="px-4 py-4 text-center tabular-nums text-red-500">{team.redCards}</td>
                      <td className="px-4 py-4">
                        <div className="flex justify-center">
                          {renderFormIndicator(team.form)}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="font-display font-bold text-xl tabular-nums text-white">{team.points}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Fixtures View
  const FixturesView = () => (
    <div className="min-h-screen bg-charcoal pt-20">
      <div className="section-padding">
        <div className="container-max mx-auto">
          <h1 className="font-display font-bold text-h2 text-white mb-8">Fixtures</h1>
          
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="bg-surface mb-8">
              <TabsTrigger value="upcoming" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black">
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="live" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black">
                Live
              </TabsTrigger>
              <TabsTrigger value="results" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black">
                Results
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="upcoming" className="space-y-4">
              {matches.filter(m => m.status === 'upcoming').map((match) => (
                <div key={match.id} className="card-surface p-6">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="text-micro text-gray-500">MW {match.matchweek}</span>
                      <div className="text-center">
                        <p className="font-display font-bold text-white">{match.date}</p>
                        <p className="text-emerald-500">{match.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3">
                        <span className="font-display font-bold text-white text-lg">{match.homeTeam}</span>
                        <img src={match.homeTeamLogo} alt={match.homeTeam} className="w-12 h-12 object-contain" />
                      </div>
                      <span className="font-display font-bold text-2xl text-gray-500">VS</span>
                      <div className="flex items-center gap-3">
                        <img src={match.awayTeamLogo} alt={match.awayTeam} className="w-12 h-12 object-contain" />
                        <span className="font-display font-bold text-white text-lg">{match.awayTeam}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{match.stadium}</span>
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>
            
            <TabsContent value="live" className="space-y-4">
              {matches.filter(m => m.status === 'live').map((match) => (
                <div key={match.id} className="card-surface p-6 border-emerald-500/30">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded animate-pulse">
                      LIVE - 67'
                    </span>
                    <span className="text-micro text-gray-500">MW {match.matchweek}</span>
                  </div>
                  <div className="flex items-center justify-center gap-8">
                    <div className="text-center">
                      <img src={match.homeTeamLogo} alt={match.homeTeam} className="w-16 h-16 object-contain mx-auto mb-2" />
                      <span className="font-display font-bold text-white">{match.homeTeam}</span>
                    </div>
                    <div className="text-center px-8">
                      <span className="font-display font-bold text-5xl text-emerald-500">
                        {match.homeScore} - {match.awayScore}
                      </span>
                    </div>
                    <div className="text-center">
                      <img src={match.awayTeamLogo} alt={match.awayTeam} className="w-16 h-16 object-contain mx-auto mb-2" />
                      <span className="font-display font-bold text-white">{match.awayTeam}</span>
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>
            
            <TabsContent value="results" className="space-y-4">
              {matches.filter(m => m.status === 'finished').map((match) => (
                <div key={match.id} className="card-surface p-6">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="text-micro text-gray-500">MW {match.matchweek}</span>
                      <span className="text-gray-400">{match.date}</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3">
                        <span className="font-display font-bold text-white text-lg">{match.homeTeam}</span>
                        <img src={match.homeTeamLogo} alt={match.homeTeam} className="w-12 h-12 object-contain" />
                      </div>
                      <span className="font-display font-bold text-2xl text-emerald-500">
                        {match.homeScore} - {match.awayScore}
                      </span>
                      <div className="flex items-center gap-3">
                        <img src={match.awayTeamLogo} alt={match.awayTeam} className="w-12 h-12 object-contain" />
                        <span className="font-display font-bold text-white text-lg">{match.awayTeam}</span>
                      </div>
                    </div>
                    <span className="text-micro text-emerald-500">FT</span>
                  </div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );

  // Players View
  const PlayersView = () => (
    <div className="min-h-screen bg-charcoal pt-20">
      <div className="section-padding">
        <div className="container-max mx-auto">
          <h1 className="font-display font-bold text-h2 text-white mb-8">Player Statistics</h1>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <Input 
                placeholder="Search players..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-surface border-white/10 text-white placeholder:text-gray-500"
              />
            </div>
            <select 
              value={playerFilter}
              onChange={(e) => setPlayerFilter(e.target.value)}
              className="bg-surface border border-white/10 text-white px-4 py-2 rounded-lg"
            >
              <option value="all">All Teams</option>
              {teams.map(t => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
            <select 
              value={playerSort}
              onChange={(e) => setPlayerSort(e.target.value as any)}
              className="bg-surface border border-white/10 text-white px-4 py-2 rounded-lg"
            >
              <option value="goals">Sort by Goals</option>
              <option value="assists">Sort by Assists</option>
              <option value="appearances">Sort by Appearances</option>
            </select>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredPlayers.map((player) => (
              <div key={player.id} className="card-surface p-5 hover-lift">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center">
                    <User className="w-8 h-8 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white">{player.name}</h3>
                    <div className="flex items-center gap-2">
                      <img src={player.teamLogo} alt={player.team} className="w-5 h-5 object-contain" />
                      <span className="text-xs text-gray-500">{player.team}</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="font-display font-bold text-emerald-500">{player.goals}</p>
                    <p className="text-xs text-gray-500">Goals</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="font-display font-bold text-emerald-500">{player.assists}</p>
                    <p className="text-xs text-gray-500">Assists</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="font-display font-bold text-emerald-500">{player.appearances}</p>
                    <p className="text-xs text-gray-500">Apps</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Stats View
  const StatsView = () => (
    <div className="min-h-screen bg-charcoal pt-20">
      <div className="section-padding">
        <div className="container-max mx-auto">
          <h1 className="font-display font-bold text-h2 text-white mb-8">League Statistics</h1>
          
          {liveMatch && (
            <div className="mb-12">
              <h2 className="font-display font-semibold text-xl text-white mb-6">Live Match Stats</h2>
              <div className="card-surface p-8">
                <div className="flex items-center justify-center gap-8 mb-8">
                  <div className="text-center">
                    <img src={liveMatch.homeTeamLogo} alt={liveMatch.homeTeam} className="w-20 h-20 object-contain mx-auto mb-2" />
                    <span className="font-display font-bold text-white text-xl">{liveMatch.homeTeam}</span>
                  </div>
                  <div className="text-center px-8">
                    <span className="font-display font-bold text-5xl text-emerald-500">
                      {liveMatch.homeScore} - {liveMatch.awayScore}
                    </span>
                    <span className="block text-red-500 text-sm mt-2 animate-pulse">LIVE 67'</span>
                  </div>
                  <div className="text-center">
                    <img src={liveMatch.awayTeamLogo} alt={liveMatch.awayTeam} className="w-20 h-20 object-contain mx-auto mb-2" />
                    <span className="font-display font-bold text-white text-xl">{liveMatch.awayTeam}</span>
                  </div>
                </div>
                
                <div className="space-y-6 max-w-2xl mx-auto">
                  {[
                    { label: 'Possession', home: liveMatchStats.possession.home, away: liveMatchStats.possession.away },
                    { label: 'Shots', home: liveMatchStats.shots.home, away: liveMatchStats.shots.away },
                    { label: 'Shots on Target', home: liveMatchStats.shotsOnTarget.home, away: liveMatchStats.shotsOnTarget.away },
                    { label: 'Corners', home: liveMatchStats.corners.home, away: liveMatchStats.corners.away },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="flex justify-between text-sm text-gray-400 mb-2">
                        <span>{stat.home}</span>
                        <span>{stat.label}</span>
                        <span>{stat.away}</span>
                      </div>
                      <div className="flex gap-1 h-2">
                        <div 
                          className="bg-emerald-500 rounded-l-full transition-all duration-1000"
                          style={{ width: `${(stat.home / (stat.home + stat.away)) * 100}%` }}
                        />
                        <div 
                          className="bg-gray-600 rounded-r-full transition-all duration-1000"
                          style={{ width: `${(stat.away / (stat.home + stat.away)) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-surface p-6">
              <h3 className="font-display font-semibold text-white mb-6">Top Scorers</h3>
              <div className="space-y-4">
                {topScorers.slice(0, 10).map((player, i) => (
                  <div key={player.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-gray-500 w-6">{i + 1}</span>
                      <div>
                        <p className="text-white font-medium">{player.name}</p>
                        <p className="text-xs text-gray-500">{player.team}</p>
                      </div>
                    </div>
                    <span className="font-display font-bold text-emerald-500 text-lg">{player.goals}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card-surface p-6">
              <h3 className="font-display font-semibold text-white mb-6">Top Assists</h3>
              <div className="space-y-4">
                {topAssists.slice(0, 10).map((player, i) => (
                  <div key={player.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-gray-500 w-6">{i + 1}</span>
                      <div>
                        <p className="text-white font-medium">{player.name}</p>
                        <p className="text-xs text-gray-500">{player.team}</p>
                      </div>
                    </div>
                    <span className="font-display font-bold text-emerald-500 text-lg">{player.assists}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Team Modal
  const TeamModal = () => {
    if (!selectedTeam) return null;
    const teamMatches = getTeamMatches(selectedTeam.name);
    const teamPlayers = players.filter(p => p.team === selectedTeam.name);
    
    return (
      <Dialog open={!!selectedTeam} onOpenChange={() => setSelectedTeam(null)}>
        <DialogContent className="max-w-4xl bg-surface border-white/10 text-white max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-4">
              <img src={selectedTeam.logo} alt={selectedTeam.name} className="w-16 h-16 object-contain" />
              <div>
                <h2 className="font-display font-bold text-2xl">{selectedTeam.name}</h2>
                <p className="text-gray-400 text-sm">Position {selectedTeam.position} in SAFWA PRO LEAGUE</p>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh]">
            <Tabs defaultValue="info" className="w-full">
              <TabsList className="bg-charcoal mb-6">
                <TabsTrigger value="info" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black">
                  Info
                </TabsTrigger>
                <TabsTrigger value="matches" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black">
                  Matches
                </TabsTrigger>
                <TabsTrigger value="squad" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black">
                  Squad
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="info" className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-charcoal p-4 rounded-lg">
                    <p className="text-gray-500 text-sm">Manager</p>
                    <p className="text-white font-medium">{selectedTeam.manager}</p>
                  </div>
                  <div className="bg-charcoal p-4 rounded-lg">
                    <p className="text-gray-500 text-sm">Stadium</p>
                    <p className="text-white font-medium">{selectedTeam.stadium}</p>
                  </div>
                  <div className="bg-charcoal p-4 rounded-lg">
                    <p className="text-gray-500 text-sm">Points</p>
                    <p className="text-emerald-500 font-display font-bold text-xl">{selectedTeam.points}</p>
                  </div>
                  <div className="bg-charcoal p-4 rounded-lg">
                    <p className="text-gray-500 text-sm">Goal Difference</p>
                    <p className="text-white font-display font-bold text-xl">
                      {selectedTeam.gd > 0 ? `+${selectedTeam.gd}` : selectedTeam.gd}
                    </p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="matches" className="space-y-3">
                {teamMatches.slice(0, 5).map((match) => (
                  <div key={match.id} className="bg-charcoal p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500 text-sm">{match.date}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white">{match.homeTeam}</span>
                        <span className="text-emerald-500 font-bold">
                          {match.status === 'upcoming' ? 'VS' : `${match.homeScore} - ${match.awayScore}`}
                        </span>
                        <span className="text-white">{match.awayTeam}</span>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      match.status === 'live' ? 'bg-red-500 text-white' :
                      match.status === 'finished' ? 'bg-emerald-500 text-black' :
                      'bg-gray-600 text-white'
                    }`}>
                      {match.status === 'live' ? 'LIVE' : match.status === 'finished' ? 'FT' : 'UPCOMING'}
                    </span>
                  </div>
                ))}
              </TabsContent>
              
              <TabsContent value="squad" className="space-y-3">
                {teamPlayers.slice(0, 8).map((player) => (
                  <div key={player.id} className="bg-charcoal p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <User className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{player.name}</p>
                        <p className="text-gray-500 text-sm">{player.position}</p>
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <span className="text-emerald-500">{player.goals} G</span>
                      <span className="text-gray-400">{player.assists} A</span>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    );
  };

  // Search Modal
  const SearchModal = () => (
    <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
      <DialogContent className="max-w-2xl bg-surface border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="font-display font-bold text-xl">Search</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input 
              placeholder="Search teams, players, matches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-charcoal border-white/10 text-white placeholder:text-gray-500"
              autoFocus
            />
          </div>
          
          {searchResults && (
            <ScrollArea className="max-h-[400px]">
              <div className="space-y-4">
                {searchResults.teams.length > 0 && (
                  <div>
                    <h4 className="text-micro text-gray-500 mb-2">TEAMS</h4>
                    <div className="space-y-2">
                      {searchResults.teams.map(team => (
                        <button
                          key={team.id}
                          onClick={() => {
                            handleTeamClick(team);
                            setIsSearchOpen(false);
                          }}
                          className="w-full flex items-center gap-3 p-3 bg-charcoal rounded-lg hover:bg-white/5 transition-colors"
                        >
                          <img src={team.logo} alt={team.name} className="w-8 h-8 object-contain" />
                          <span className="text-white">{team.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {searchResults.players.length > 0 && (
                  <div>
                    <h4 className="text-micro text-gray-500 mb-2">PLAYERS</h4>
                    <div className="space-y-2">
                      {searchResults.players.map(player => (
                        <div key={player.id} className="flex items-center gap-3 p-3 bg-charcoal rounded-lg">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <User className="w-4 h-4 text-emerald-500" />
                          </div>
                          <div>
                            <span className="text-white">{player.name}</span>
                            <span className="text-gray-500 text-sm ml-2">{player.team}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {searchResults.matches.length > 0 && (
                  <div>
                    <h4 className="text-micro text-gray-500 mb-2">MATCHES</h4>
                    <div className="space-y-2">
                      {searchResults.matches.map(match => (
                        <div key={match.id} className="flex items-center justify-between p-3 bg-charcoal rounded-lg">
                          <div className="flex items-center gap-2">
                            <span className="text-white">{match.homeTeam}</span>
                            <span className="text-emerald-500">VS</span>
                            <span className="text-white">{match.awayTeam}</span>
                          </div>
                          <span className="text-gray-500 text-sm">{match.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {searchResults.teams.length === 0 && searchResults.players.length === 0 && searchResults.matches.length === 0 && (
                  <p className="text-gray-500 text-center py-8">No results found</p>
                )}
              </div>
            </ScrollArea>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );

  // Main Render
  return (
    <div className="min-h-screen bg-charcoal">
      <div className="grain-overlay" />
      <Navigation />
      
      {currentView === 'home' && (
        <>
          <HeroSection />
          <StandingsSection />
          <FeaturedMatchSection />
          <ClubSpotlightSection />
          <ScheduleSection />
          <NewsSection />
          <NewsletterSection />
          <StatsDashboardSection />
          <Footer />
        </>
      )}
      
      {currentView === 'standings' && <FullStandingsView />}
      {currentView === 'fixtures' && <FixturesView />}
      {currentView === 'players' && <PlayersView />}
      {currentView === 'stats' && <StatsView />}
      
      <TeamModal />
      <SearchModal />
    </div>
  );
}

export default App;
