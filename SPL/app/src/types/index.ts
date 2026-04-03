export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  position: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  yellowCards: number;
  redCards: number;
  form: ('W' | 'D' | 'L')[];
  points: number;
  manager: string;
  stadium: string;
}

export interface Player {
  id: string;
  name: string;
  team: string;
  teamLogo: string;
  position: string;
  photo?: string;
  goals: number;
  assists: number;
  appearances: number;
  minutesPlayed: number;
  cleanSheets?: number;
  yellowCards?: number;
  redCards?: number;
}

export interface Match {
  id: string;
  homeTeam: string;
  homeTeamLogo: string;
  awayTeam: string;
  awayTeamLogo: string;
  homeScore?: number;
  awayScore?: number;
  date: string;
  time: string;
  stadium: string;
  status: 'upcoming' | 'live' | 'finished';
  matchweek: number;
}

export interface LiveMatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
  fouls: { home: number; away: number };
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  image: string;
  date: string;
}

export type ViewType = 'home' | 'standings' | 'fixtures' | 'players' | 'stats' | 'live';
