import { Router } from 'express';
import { CricketService } from '../services/cricketService';

export const matchesRouter = Router();
const cricketService = new CricketService();

// Get all live matches
matchesRouter.get('/', async (req, res) => {
  try {
    const matches = await cricketService.getLiveMatches();
    res.json(matches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// Get match scorecard by ID
matchesRouter.get('/:matchId/scorecard', async (req, res) => {
  try {
    const { matchId } = req.params;
    const scorecard = await cricketService.getMatchScorecard(matchId);
    if (!scorecard) {
      return res.status(404).json({ error: 'Match not found' });
    }
    res.json(scorecard);
  } catch (error) {
    console.error('Error fetching scorecard:', error);
    res.status(500).json({ error: 'Failed to fetch scorecard' });
  }
});

// Search matches by team or tournament
matchesRouter.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    const matches = await cricketService.searchMatches(query as string);
    res.json(matches);
  } catch (error) {
    console.error('Error searching matches:', error);
    res.status(500).json({ error: 'Failed to search matches' });
  }
});