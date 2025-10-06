import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { getMatchScorecard } from '../services/api';

interface Batsman {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOut: boolean;
  dismissal?: string;
}

interface Bowler {
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

interface Innings {
  inningsNumber: number;
  runs: number;
  wickets: number;
  overs: number;
  runRate: number;
  batsmen?: Batsman[];
  bowlers?: Bowler[];
}

interface TeamScore {
  name: string;
  shortName: string;
  innings: Innings[];
}

interface Scorecard {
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

const ScorecardPage: React.FC = () => {
  const { matchId } = useParams<{ matchId: string }>();
  const [scorecard, setScorecard] = useState<Scorecard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchScorecard = async () => {
    if (!matchId) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await getMatchScorecard(matchId);
      setScorecard(data);
    } catch (err) {
      setError('Failed to fetch scorecard. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScorecard();
  }, [matchId]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={fetchScorecard} />;
  if (!scorecard) return <ErrorMessage message="Scorecard not found" />;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Match Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{scorecard.title}</h1>
          <p className="text-lg font-medium text-green-600 mb-2">{scorecard.status}</p>
          <div className="text-sm text-gray-600 space-y-1">
            <p><strong>Venue:</strong> {scorecard.venue}</p>
            <p><strong>Date:</strong> {new Date(scorecard.date).toLocaleDateString()}</p>
            {scorecard.tossInfo && <p><strong>Toss:</strong> {scorecard.tossInfo}</p>}
            {scorecard.currentInnings && <p><strong>Current:</strong> {scorecard.currentInnings}</p>}
            {scorecard.matchSummary && <p><strong>Summary:</strong> {scorecard.matchSummary}</p>}
          </div>
        </div>

        {/* Team Scores */}
        <div className="grid gap-6 lg:grid-cols-2">
          {[scorecard.teams.team1, scorecard.teams.team2].map((team, teamIndex) => (
            <div key={team.name} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {team.name} ({team.shortName})
              </h2>
              
              {team.innings.map((innings, inningsIndex) => (
                <div key={inningsIndex} className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {innings.inningsNumber === 1 ? '1st Innings' : '2nd Innings'}
                    </h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {innings.runs}/{innings.wickets}
                      </div>
                      <div className="text-sm text-gray-600">
                        ({innings.overs} overs, RR: {innings.runRate})
                      </div>
                    </div>
                  </div>

                  {/* Batsmen */}
                  {innings.batsmen && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-800 mb-2">Batsmen</h4>
                      <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="text-left py-2">Batsman</th>
                              <th className="text-right py-2">R</th>
                              <th className="text-right py-2">B</th>
                              <th className="text-right py-2">4s</th>
                              <th className="text-right py-2">6s</th>
                              <th className="text-right py-2">SR</th>
                            </tr>
                          </thead>
                          <tbody>
                            {innings.batsmen.map((batsman, idx) => (
                              <tr key={idx} className="border-b border-gray-100">
                                <td className="py-2">
                                  <div>
                                    <div className="font-medium">{batsman.name}</div>
                                    {batsman.isOut && batsman.dismissal && (
                                      <div className="text-xs text-red-600">{batsman.dismissal}</div>
                                    )}
                                  </div>
                                </td>
                                <td className="text-right py-2 font-semibold">{batsman.runs}</td>
                                <td className="text-right py-2">{batsman.balls}</td>
                                <td className="text-right py-2">{batsman.fours}</td>
                                <td className="text-right py-2">{batsman.sixes}</td>
                                <td className="text-right py-2">{batsman.strikeRate.toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Bowlers */}
                  {innings.bowlers && (
                    <div>
                      <h4 className="font-medium text-gray-800 mb-2">Bowlers</h4>
                      <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="text-left py-2">Bowler</th>
                              <th className="text-right py-2">O</th>
                              <th className="text-right py-2">M</th>
                              <th className="text-right py-2">R</th>
                              <th className="text-right py-2">W</th>
                              <th className="text-right py-2">Econ</th>
                            </tr>
                          </thead>
                          <tbody>
                            {innings.bowlers.map((bowler, idx) => (
                              <tr key={idx} className="border-b border-gray-100">
                                <td className="py-2 font-medium">{bowler.name}</td>
                                <td className="text-right py-2">{bowler.overs}</td>
                                <td className="text-right py-2">{bowler.maidens}</td>
                                <td className="text-right py-2">{bowler.runs}</td>
                                <td className="text-right py-2 font-semibold">{bowler.wickets}</td>
                                <td className="text-right py-2">{bowler.economy.toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScorecardPage;