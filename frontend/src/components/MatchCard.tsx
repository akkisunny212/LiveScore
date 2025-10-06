import React from 'react';
import { Link } from 'react-router-dom';

interface Match {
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

interface MatchCardProps {
  match: Match;
}

const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const isLive = match.status.toLowerCase().includes('live');
  
  return (
    <Link to={`/scorecard/${match.id}`}>
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border-l-4 border-green-500">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{match.title}</h3>
            <p className="text-sm text-gray-600">{match.series}</p>
          </div>
          <div className="text-right">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              isLive ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
            }`}>
              {isLive ? 'LIVE' : match.matchType}
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <span className="font-medium text-gray-800">{match.teams.team1.shortName}</span>
              <span className="text-gray-600">{match.teams.team1.name}</span>
            </div>
            <span className="font-mono font-semibold text-gray-800">
              {match.teams.team1.score || 'Yet to bat'}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <span className="font-medium text-gray-800">{match.teams.team2.shortName}</span>
              <span className="text-gray-600">{match.teams.team2.name}</span>
            </div>
            <span className="font-mono font-semibold text-gray-800">
              {match.teams.team2.score || 'Yet to bat'}
            </span>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm font-medium text-gray-800">{match.status}</p>
          <p className="text-xs text-gray-600 mt-1">{match.venue}</p>
        </div>
      </div>
    </Link>
  );
};

export default MatchCard;