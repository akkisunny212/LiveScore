import axios from 'axios';

export interface Match {
  id: string;
  title: string;
  status: string;
  venue: string;
  date: string;
  teams: {
    team1: {
      name: string;
      shortName: string;
      score?: string;
    };
    team2: {
      name: string;
      shortName: string;
      score?: string;
    };
  };
  matchType: string;
  series: string;
}

export interface Scorecard {
  matchId: string;
  title: string;
  status: string;
  venue: string;
  date: string;
  tossInfo?: string;
  teams: {
    team1: TeamScore;
    team2: TeamScore;
  };
  currentInnings?: string;
  matchSummary?: string;
}

export interface TeamScore {
  name: string;
  shortName: string;
  innings: Innings[];
}

export interface Innings {
  inningsNumber: number;
  runs: number;
  wickets: number;
  overs: number;
  runRate: number;
  batsmen?: Batsman[];
  bowlers?: Bowler[];
}

export interface Batsman {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOut: boolean;
  dismissal?: string;
}

export interface Bowler {
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

export class CricketService {
  private matches: Match[] = [];
  private scorecards: Map<string, Scorecard> = new Map();
  
  // Note: Using mock data for demo. Replace with actual API integration
  private readonly API_BASE_URL = process.env.CRICKET_API_URL || 'https://api.cricapi.com/v1';
  private readonly API_KEY = process.env.CRICKET_API_KEY || 'demo-key';

  async refreshMatchData(): Promise<void> {
    try {
      // For demo purposes, we'll use mock data
      // In production, replace this with actual API calls
      await this.fetchMockData();
    } catch (error) {
      console.error('Error refreshing match data:', error);
    }
  }

  async getLiveMatches(): Promise<Match[]> {
    if (this.matches.length === 0) {
      await this.fetchMockData();
    }
    return this.matches;
  }

  async getMatchScorecard(matchId: string): Promise<Scorecard | null> {
    if (!this.scorecards.has(matchId)) {
      await this.fetchMockScorecard(matchId);
    }
    return this.scorecards.get(matchId) || null;
  }

  async searchMatches(query: string): Promise<Match[]> {
    const matches = await this.getLiveMatches();
    const searchTerm = query.toLowerCase();
    
    return matches.filter(match => 
      match.title.toLowerCase().includes(searchTerm) ||
      match.teams.team1.name.toLowerCase().includes(searchTerm) ||
      match.teams.team2.name.toLowerCase().includes(searchTerm) ||
      match.series.toLowerCase().includes(searchTerm)
    );
  }

  private async fetchMockData(): Promise<void> {
    // Mock data - replace with actual API integration
    this.matches = [
      {
        id: 'match-1',
        title: 'India vs Australia, 1st Test',
        status: 'Live - India 245/4 (65.2)',
        venue: 'Melbourne Cricket Ground',
        date: '2025-10-06',
        teams: {
          team1: {
            name: 'India',
            shortName: 'IND',
            score: '245/4 (65.2)'
          },
          team2: {
            name: 'Australia',
            shortName: 'AUS',
            score: '387 & 156/3 (42.1)'
          }
        },
        matchType: 'Test',
        series: 'Border-Gavaskar Trophy 2025'
      },
      {
        id: 'match-2',
        title: 'England vs South Africa, 2nd ODI',
        status: 'Live - England 156/3 (28.4)',
        venue: 'Lords Cricket Ground',
        date: '2025-10-06',
        teams: {
          team1: {
            name: 'England',
            shortName: 'ENG',
            score: '156/3 (28.4)'
          },
          team2: {
            name: 'South Africa',
            shortName: 'SA',
            score: '287/8 (50)'
          }
        },
        matchType: 'ODI',
        series: 'England vs South Africa ODI Series 2025'
      },
      {
        id: 'match-3',
        title: 'Pakistan vs New Zealand, T20I',
        status: 'Completed - Pakistan won by 5 wickets',
        venue: 'National Stadium, Karachi',
        date: '2025-10-05',
        teams: {
          team1: {
            name: 'Pakistan',
            shortName: 'PAK',
            score: '168/5 (19.2)'
          },
          team2: {
            name: 'New Zealand',
            shortName: 'NZ',
            score: '165/7 (20)'
          }
        },
        matchType: 'T20I',
        series: 'Pakistan vs New Zealand T20I Series 2025'
      }
    ];
  }

  private async fetchMockScorecard(matchId: string): Promise<void> {
    // Mock scorecard data - replace with actual API integration
    if (matchId === 'match-1') {
      const scorecard: Scorecard = {
        matchId: 'match-1',
        title: 'India vs Australia, 1st Test',
        status: 'Live - India 245/4 (65.2)',
        venue: 'Melbourne Cricket Ground',
        date: '2025-10-06',
        tossInfo: 'Australia won the toss and elected to bat first',
        currentInnings: '1st Innings - India',
        matchSummary: 'India trail by 142 runs',
        teams: {
          team1: {
            name: 'India',
            shortName: 'IND',
            innings: [{
              inningsNumber: 1,
              runs: 245,
              wickets: 4,
              overs: 65.2,
              runRate: 3.75,
              batsmen: [
                {
                  name: 'Rohit Sharma (c)',
                  runs: 48,
                  balls: 89,
                  fours: 6,
                  sixes: 0,
                  strikeRate: 53.93,
                  isOut: true,
                  dismissal: 'c Smith b Cummins'
                },
                {
                  name: 'KL Rahul',
                  runs: 62,
                  balls: 127,
                  fours: 8,
                  sixes: 1,
                  strikeRate: 48.82,
                  isOut: true,
                  dismissal: 'lbw b Lyon'
                },
                {
                  name: 'Cheteshwar Pujara',
                  runs: 35,
                  balls: 78,
                  fours: 4,
                  sixes: 0,
                  strikeRate: 44.87,
                  isOut: false
                },
                {
                  name: 'Virat Kohli',
                  runs: 67,
                  balls: 156,
                  fours: 7,
                  sixes: 0,
                  strikeRate: 42.95,
                  isOut: false
                }
              ],
              bowlers: [
                {
                  name: 'Pat Cummins',
                  overs: 15,
                  maidens: 3,
                  runs: 45,
                  wickets: 2,
                  economy: 3.0
                },
                {
                  name: 'Nathan Lyon',
                  overs: 22.2,
                  maidens: 5,
                  runs: 78,
                  wickets: 1,
                  economy: 3.49
                }
              ]
            }]
          },
          team2: {
            name: 'Australia',
            shortName: 'AUS',
            innings: [{
              inningsNumber: 1,
              runs: 387,
              wickets: 10,
              overs: 98.4,
              runRate: 3.92,
              batsmen: [
                {
                  name: 'David Warner',
                  runs: 89,
                  balls: 143,
                  fours: 11,
                  sixes: 1,
                  strikeRate: 62.24,
                  isOut: true,
                  dismissal: 'c Rahul b Bumrah'
                },
                {
                  name: 'Steve Smith',
                  runs: 104,
                  balls: 192,
                  fours: 13,
                  sixes: 0,
                  strikeRate: 54.17,
                  isOut: true,
                  dismissal: 'c Kohli b Shami'
                }
              ],
              bowlers: [
                {
                  name: 'Jasprit Bumrah',
                  overs: 24,
                  maidens: 8,
                  runs: 89,
                  wickets: 4,
                  economy: 3.71
                },
                {
                  name: 'Mohammed Shami',
                  overs: 22.4,
                  maidens: 4,
                  runs: 92,
                  wickets: 3,
                  economy: 4.06
                }
              ]
            }]
          }
        }
      };
      this.scorecards.set(matchId, scorecard);
    }
    
    else if (matchId === 'match-2') {
      const scorecard: Scorecard = {
        matchId: 'match-2',
        title: 'England vs South Africa, 2nd ODI',
        status: 'Live - England 156/3 (28.4)',
        venue: 'Lords Cricket Ground',
        date: '2025-10-06',
        tossInfo: 'South Africa won the toss and elected to bat first',
        currentInnings: '1st Innings - England',
        matchSummary: 'England need 132 runs in 21.2 overs',
        teams: {
          team1: {
            name: 'England',
            shortName: 'ENG',
            innings: [{
              inningsNumber: 1,
              runs: 156,
              wickets: 3,
              overs: 28.4,
              runRate: 5.44,
              batsmen: [
                {
                  name: 'Jason Roy',
                  runs: 45,
                  balls: 52,
                  fours: 6,
                  sixes: 1,
                  strikeRate: 86.54,
                  isOut: true,
                  dismissal: 'c de Kock b Rabada'
                },
                {
                  name: 'Joe Root',
                  runs: 38,
                  balls: 41,
                  fours: 4,
                  sixes: 0,
                  strikeRate: 92.68,
                  isOut: false
                },
                {
                  name: 'Ben Stokes',
                  runs: 42,
                  balls: 38,
                  fours: 4,
                  sixes: 2,
                  strikeRate: 110.53,
                  isOut: false
                },
                {
                  name: 'Eoin Morgan (c)',
                  runs: 18,
                  balls: 22,
                  fours: 2,
                  sixes: 0,
                  strikeRate: 81.82,
                  isOut: true,
                  dismissal: 'lbw b Shamsi'
                }
              ],
              bowlers: [
                {
                  name: 'Kagiso Rabada',
                  overs: 6,
                  maidens: 0,
                  runs: 32,
                  wickets: 2,
                  economy: 5.33
                },
                {
                  name: 'Tabraiz Shamsi',
                  overs: 8,
                  maidens: 1,
                  runs: 34,
                  wickets: 1,
                  economy: 4.25
                }
              ]
            }]
          },
          team2: {
            name: 'South Africa',
            shortName: 'SA',
            innings: [{
              inningsNumber: 1,
              runs: 287,
              wickets: 8,
              overs: 50,
              runRate: 5.74,
              batsmen: [
                {
                  name: 'Quinton de Kock (wk)',
                  runs: 78,
                  balls: 89,
                  fours: 9,
                  sixes: 2,
                  strikeRate: 87.64,
                  isOut: true,
                  dismissal: 'c Buttler b Archer'
                },
                {
                  name: 'Rassie van der Dussen',
                  runs: 95,
                  balls: 97,
                  fours: 8,
                  sixes: 3,
                  strikeRate: 97.94,
                  isOut: false
                },
                {
                  name: 'Aiden Markram',
                  runs: 56,
                  balls: 71,
                  fours: 6,
                  sixes: 1,
                  strikeRate: 78.87,
                  isOut: true,
                  dismissal: 'b Wood'
                }
              ],
              bowlers: [
                {
                  name: 'Jofra Archer',
                  overs: 10,
                  maidens: 0,
                  runs: 52,
                  wickets: 3,
                  economy: 5.20
                },
                {
                  name: 'Mark Wood',
                  overs: 10,
                  maidens: 1,
                  runs: 58,
                  wickets: 2,
                  economy: 5.80
                }
              ]
            }]
          }
        }
      };
      this.scorecards.set(matchId, scorecard);
    }
    
    else if (matchId === 'match-3') {
      const scorecard: Scorecard = {
        matchId: 'match-3',
        title: 'Pakistan vs New Zealand, T20I',
        status: 'Completed - Pakistan won by 5 wickets',
        venue: 'National Stadium, Karachi',
        date: '2025-10-05',
        tossInfo: 'New Zealand won the toss and elected to bat first',
        currentInnings: 'Match Completed',
        matchSummary: 'Pakistan won by 5 wickets with 4 balls remaining',
        teams: {
          team1: {
            name: 'Pakistan',
            shortName: 'PAK',
            innings: [{
              inningsNumber: 1,
              runs: 168,
              wickets: 5,
              overs: 19.2,
              runRate: 8.69,
              batsmen: [
                {
                  name: 'Babar Azam (c)',
                  runs: 65,
                  balls: 42,
                  fours: 7,
                  sixes: 2,
                  strikeRate: 154.76,
                  isOut: true,
                  dismissal: 'c Phillips b Boult'
                },
                {
                  name: 'Mohammad Rizwan (wk)',
                  runs: 48,
                  balls: 35,
                  fours: 4,
                  sixes: 2,
                  strikeRate: 137.14,
                  isOut: false
                },
                {
                  name: 'Fakhar Zaman',
                  runs: 32,
                  balls: 24,
                  fours: 3,
                  sixes: 1,
                  strikeRate: 133.33,
                  isOut: true,
                  dismissal: 'run out (Conway)'
                },
                {
                  name: 'Shadab Khan',
                  runs: 18,
                  balls: 12,
                  fours: 1,
                  sixes: 1,
                  strikeRate: 150.0,
                  isOut: false
                }
              ],
              bowlers: [
                {
                  name: 'Trent Boult',
                  overs: 4,
                  maidens: 0,
                  runs: 35,
                  wickets: 2,
                  economy: 8.75
                },
                {
                  name: 'Tim Southee',
                  overs: 3.2,
                  maidens: 0,
                  runs: 28,
                  wickets: 1,
                  economy: 8.40
                }
              ]
            }]
          },
          team2: {
            name: 'New Zealand',
            shortName: 'NZ',
            innings: [{
              inningsNumber: 1,
              runs: 165,
              wickets: 7,
              overs: 20,
              runRate: 8.25,
              batsmen: [
                {
                  name: 'Martin Guptill',
                  runs: 71,
                  balls: 46,
                  fours: 8,
                  sixes: 3,
                  strikeRate: 154.35,
                  isOut: true,
                  dismissal: 'c Rizwan b Shaheen'
                },
                {
                  name: 'Kane Williamson (c)',
                  runs: 45,
                  balls: 38,
                  fours: 4,
                  sixes: 1,
                  strikeRate: 118.42,
                  isOut: true,
                  dismissal: 'lbw b Shadab'
                },
                {
                  name: 'Devon Conway',
                  runs: 28,
                  balls: 22,
                  fours: 3,
                  sixes: 1,
                  strikeRate: 127.27,
                  isOut: false
                },
                {
                  name: 'Glenn Phillips',
                  runs: 15,
                  balls: 12,
                  fours: 1,
                  sixes: 1,
                  strikeRate: 125.0,
                  isOut: true,
                  dismissal: 'c Babar b Haris'
                }
              ],
              bowlers: [
                {
                  name: 'Shaheen Afridi',
                  overs: 4,
                  maidens: 0,
                  runs: 32,
                  wickets: 2,
                  economy: 8.0
                },
                {
                  name: 'Shadab Khan',
                  overs: 4,
                  maidens: 0,
                  runs: 28,
                  wickets: 2,
                  economy: 7.0
                }
              ]
            }]
          }
        }
      };
      this.scorecards.set(matchId, scorecard);
    }
  }

  // Method to integrate with actual cricket API
  private async fetchFromAPI(endpoint: string): Promise<any> {
    try {
      const response = await axios.get(`${this.API_BASE_URL}/${endpoint}`, {
        params: {
          apikey: this.API_KEY
        }
      });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
}