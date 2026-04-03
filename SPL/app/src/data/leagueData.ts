import type { Team, Player, Match, NewsItem } from '@/types';

// Real logo URLs from reliable sources
const alHilalLogo = 'https://upload.wikimedia.org/wikipedia/en/5/55/Al_Hilal_SFC_logo.svg';
const alNassrLogo = 'https://upload.wikimedia.org/wikipedia/en/9/9d/Al-Nassr_FC_logo.svg';
const alAhliLogo = 'https://upload.wikimedia.org/wikipedia/en/1/17/Al-Ahli_Saudi_FC_logo.svg';
const alIttihadLogo = 'https://upload.wikimedia.org/wikipedia/en/0/01/Al-Ittihad_Club_logo.svg';

export const teams: Team[] = [
  {
    id: 'al-hilal',
    name: 'Al Hilal',
    shortName: 'HIL',
    logo: alHilalLogo,
    position: 1,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    yellowCards: 0,
    redCards: 0,
    form: [],
    points: 0,
    manager: 'Jorge Jesus',
    stadium: 'NHIA Ground Riyadh'
  },
  {
    id: 'al-nassr',
    name: 'Al Nassr',
    shortName: 'NSR',
    logo: alNassrLogo,
    position: 2,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    yellowCards: 0,
    redCards: 0,
    form: [],
    points: 0,
    manager: 'Stefano Pioli',
    stadium: 'NHIA Ground Riyadh'
  },
  {
    id: 'al-ahli',
    name: 'Al Ahli',
    shortName: 'AHL',
    logo: alAhliLogo,
    position: 3,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    yellowCards: 0,
    redCards: 0,
    form: [],
    points: 0,
    manager: 'Matthias Jaissle',
    stadium: 'NHIA Ground Jeddah'
  },
  {
    id: 'al-ittihad',
    name: 'Al Ittihad',
    shortName: 'ITT',
    logo: alIttihadLogo,
    position: 4,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    yellowCards: 0,
    redCards: 0,
    form: [],
    points: 0,
    manager: 'Laurent Blanc',
    stadium: 'NHIA Ground Jeddah'
  }
];

export const players: Player[] = [
  { id: '1', name: 'Cristiano Ronaldo', team: 'Al Nassr', teamLogo: alNassrLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '2', name: 'Aleksandar Mitrović', team: 'Al Hilal', teamLogo: alHilalLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '3', name: 'Karim Benzema', team: 'Al Ittihad', teamLogo: alIttihadLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '4', name: 'Roberto Firmino', team: 'Al Ahli', teamLogo: alAhliLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '5', name: 'Salem Al-Dawsari', team: 'Al Hilal', teamLogo: alHilalLogo, position: 'MF', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '6', name: 'Sadio Mané', team: 'Al Nassr', teamLogo: alNassrLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '7', name: 'Riyad Mahrez', team: 'Al Ahli', teamLogo: alAhliLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '8', name: 'Neymar Jr', team: 'Al Hilal', teamLogo: alHilalLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '9', name: 'Fabinho', team: 'Al Ittihad', teamLogo: alIttihadLogo, position: 'MF', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0, cleanSheets: 0 },
  { id: '10', name: 'Yassine Bounou', team: 'Al Hilal', teamLogo: alHilalLogo, position: 'GK', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0, cleanSheets: 0 },
  { id: '11', name: 'Edouard Mendy', team: 'Al Ahli', teamLogo: alAhliLogo, position: 'GK', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0, cleanSheets: 0 },
  { id: '12', name: 'Marcelo Grohe', team: 'Al Ittihad', teamLogo: alIttihadLogo, position: 'GK', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0, cleanSheets: 0 },
  { id: '13', name: 'Otávio', team: 'Al Nassr', teamLogo: alNassrLogo, position: 'MF', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '14', name: 'Sergej Milinković-Savić', team: 'Al Hilal', teamLogo: alHilalLogo, position: 'MF', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '15', name: 'Ivan Toney', team: 'Al Ahli', teamLogo: alAhliLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
  { id: '16', name: "N'Golo Kanté", team: 'Al Ittihad', teamLogo: alIttihadLogo, position: 'MF', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0, yellowCards: 0 },
  { id: '17', name: 'David Ospina', team: 'Al Nassr', teamLogo: alNassrLogo, position: 'GK', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0, cleanSheets: 0 },
  { id: '18', name: 'Malcom', team: 'Al Hilal', teamLogo: alHilalLogo, position: 'FW', goals: 0, assists: 0, appearances: 0, minutesPlayed: 0 },
];

export const topScorers = players.sort((a, b) => b.goals - a.goals).slice(0, 5);
export const topAssists = players.sort((a, b) => b.assists - a.assists).slice(0, 5);
export const cleanSheets = players.filter(p => p.cleanSheets).sort((a, b) => (b.cleanSheets || 0) - (a.cleanSheets || 0)).slice(0, 5);
export const mostYellowCards = players.filter(p => p.yellowCards).sort((a, b) => (b.yellowCards || 0) - (a.yellowCards || 0)).slice(0, 5);

// Round-robin fixtures: Each team plays each other twice (home and away)
// 4 teams = 6 matches per round, 2 rounds = 12 total matches
export const matches: Match[] = [
  // Matchweek 1
  {
    id: '1',
    homeTeam: 'Al Hilal',
    homeTeamLogo: alHilalLogo,
    awayTeam: 'Al Nassr',
    awayTeamLogo: alNassrLogo,
    date: '2025-04-10',
    time: '20:30',
    stadium: 'NHIA Ground Riyadh',
    status: 'upcoming',
    matchweek: 1
  },
  {
    id: '2',
    homeTeam: 'Al Ahli',
    homeTeamLogo: alAhliLogo,
    awayTeam: 'Al Ittihad',
    awayTeamLogo: alIttihadLogo,
    date: '2025-04-11',
    time: '20:30',
    stadium: 'NHIA Ground Jeddah',
    status: 'upcoming',
    matchweek: 1
  },
  // Matchweek 2
  {
    id: '3',
    homeTeam: 'Al Hilal',
    homeTeamLogo: alHilalLogo,
    awayTeam: 'Al Ahli',
    awayTeamLogo: alAhliLogo,
    date: '2025-04-17',
    time: '20:30',
    stadium: 'NHIA Ground Riyadh',
    status: 'upcoming',
    matchweek: 2
  },
  {
    id: '4',
    homeTeam: 'Al Nassr',
    homeTeamLogo: alNassrLogo,
    awayTeam: 'Al Ittihad',
    awayTeamLogo: alIttihadLogo,
    date: '2025-04-18',
    time: '20:30',
    stadium: 'NHIA Ground Riyadh',
    status: 'upcoming',
    matchweek: 2
  },
  // Matchweek 3
  {
    id: '5',
    homeTeam: 'Al Ittihad',
    homeTeamLogo: alIttihadLogo,
    awayTeam: 'Al Hilal',
    awayTeamLogo: alHilalLogo,
    date: '2025-04-24',
    time: '20:30',
    stadium: 'NHIA Ground Jeddah',
    status: 'upcoming',
    matchweek: 3
  },
  {
    id: '6',
    homeTeam: 'Al Nassr',
    homeTeamLogo: alNassrLogo,
    awayTeam: 'Al Ahli',
    awayTeamLogo: alAhliLogo,
    date: '2025-04-25',
    time: '20:30',
    stadium: 'NHIA Ground Riyadh',
    status: 'upcoming',
    matchweek: 3
  },
  // Matchweek 4 (Return fixtures)
  {
    id: '7',
    homeTeam: 'Al Nassr',
    homeTeamLogo: alNassrLogo,
    awayTeam: 'Al Hilal',
    awayTeamLogo: alHilalLogo,
    date: '2025-05-01',
    time: '20:30',
    stadium: 'NHIA Ground Riyadh',
    status: 'upcoming',
    matchweek: 4
  },
  {
    id: '8',
    homeTeam: 'Al Ittihad',
    homeTeamLogo: alIttihadLogo,
    awayTeam: 'Al Ahli',
    awayTeamLogo: alAhliLogo,
    date: '2025-05-02',
    time: '20:30',
    stadium: 'NHIA Ground Jeddah',
    status: 'upcoming',
    matchweek: 4
  },
  // Matchweek 5
  {
    id: '9',
    homeTeam: 'Al Ahli',
    homeTeamLogo: alAhliLogo,
    awayTeam: 'Al Hilal',
    awayTeamLogo: alHilalLogo,
    date: '2025-05-08',
    time: '20:30',
    stadium: 'NHIA Ground Jeddah',
    status: 'upcoming',
    matchweek: 5
  },
  {
    id: '10',
    homeTeam: 'Al Ittihad',
    homeTeamLogo: alIttihadLogo,
    awayTeam: 'Al Nassr',
    awayTeamLogo: alNassrLogo,
    date: '2025-05-09',
    time: '20:30',
    stadium: 'NHIA Ground Jeddah',
    status: 'upcoming',
    matchweek: 5
  },
  // Matchweek 6
  {
    id: '11',
    homeTeam: 'Al Hilal',
    homeTeamLogo: alHilalLogo,
    awayTeam: 'Al Ittihad',
    awayTeamLogo: alIttihadLogo,
    date: '2025-05-15',
    time: '20:30',
    stadium: 'NHIA Ground Riyadh',
    status: 'upcoming',
    matchweek: 6
  },
  {
    id: '12',
    homeTeam: 'Al Ahli',
    homeTeamLogo: alAhliLogo,
    awayTeam: 'Al Nassr',
    awayTeamLogo: alNassrLogo,
    date: '2025-05-16',
    time: '20:30',
    stadium: 'NHIA Ground Jeddah',
    status: 'upcoming',
    matchweek: 6
  }
];

export const liveMatch: Match | undefined = undefined;

export const liveMatchStats = {
  possession: { home: 50, away: 50 },
  shots: { home: 0, away: 0 },
  shotsOnTarget: { home: 0, away: 0 },
  corners: { home: 0, away: 0 },
  yellowCards: { home: 0, away: 0 },
  redCards: { home: 0, away: 0 },
  fouls: { home: 0, away: 0 }
};

export const news: NewsItem[] = [
  {
    id: '1',
    title: 'SAFWA PRO LEAGUE kicks off with exciting fixtures',
    category: 'News',
    image: '/news_01.jpg',
    date: '2025-04-08'
  },
  {
    id: '2',
    title: 'Top stars ready for new season challenge',
    category: 'Feature',
    image: '/news_02.jpg',
    date: '2025-04-07'
  },
  {
    id: '3',
    title: 'Managers press conference ahead of opening weekend',
    category: 'Video',
    image: '/news_03.jpg',
    date: '2025-04-06'
  },
  {
    id: '4',
    title: 'Team squads finalized for 2025 season',
    category: 'Medical',
    image: '/news_04.jpg',
    date: '2025-04-05'
  },
  {
    id: '5',
    title: 'Tactical preview: What to expect this season',
    category: 'Analysis',
    image: '/news_05.jpg',
    date: '2025-04-04'
  },
  {
    id: '6',
    title: 'Fans excited for league opener',
    category: 'Community',
    image: '/news_06.jpg',
    date: '2025-04-03'
  }
];

export const getTeamById = (id: string) => teams.find(t => t.id === id);
export const getTeamMatches = (teamName: string) => matches.filter(m => m.homeTeam === teamName || m.awayTeam === teamName);
export const getTeamPlayers = (teamName: string) => players.filter(p => p.team === teamName);
