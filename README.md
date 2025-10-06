# Cricket Live Scores Web Application

A full-stack web application that displays live cricket scores from publicly available APIs, similar to Cricbuzz in structure and functionality.

## Features

- 🏏 Live cricket match scores and updates
- 📊 Detailed scorecards with batting and bowling statistics
- 🔍 Search functionality for matches, teams, and tournaments
- 📱 Responsive design for mobile and desktop
- ⚡ Real-time data refresh every 30 seconds
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

### Frontend
- **React.js** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **Axios** for external API integration
- **node-cron** for scheduled data refresh
- **CORS, Helmet, Morgan** for security and logging

## Project Structure

```
LiveScore/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Main page components
│   │   ├── services/      # API service layer
│   │   └── ...
│   └── ...
├── backend/           # Node.js backend API
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── services/      # Business logic services
│   │   └── ...
│   └── ...
└── README.md
```

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LiveScore
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

1. **Backend Environment**
   ```bash
   cd backend
   cp .env.example .env
   ```
   Edit `.env` and add your cricket API key:
   ```
   PORT=5000
   CRICKET_API_URL=https://api.cricapi.com/v1
   CRICKET_API_KEY=your-actual-api-key
   ```

2. **Frontend Environment**
   ```bash
   cd frontend
   cp .env.example .env
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Backend will run on http://localhost:5000

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on http://localhost:3000

## API Integration

The application is designed to work with cricket data APIs. Currently configured for:

- **CricAPI** (https://cricapi.com/)
- **ESPN Cricinfo API**
- **SportsRadar Cricket API**

### Getting API Keys

1. Visit your chosen cricket API provider
2. Sign up for a free account
3. Obtain your API key
4. Add it to the backend `.env` file

## Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production server

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## API Endpoints

- `GET /api/matches` - Get all live matches
- `GET /api/matches/:matchId/scorecard` - Get detailed scorecard
- `GET /api/matches/search?query=` - Search matches
- `GET /api/health` - Health check

## Features in Detail

### Live Match Listing
- Shows all ongoing matches
- Team names, scores, and match status
- Real-time updates every 30 seconds

### Detailed Scorecard
- Complete batting and bowling statistics
- Innings-wise breakdown
- Match summary and toss information

### Search Functionality
- Search by team names
- Filter by tournament/series
- Real-time search results

### Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interface

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Cricket data provided by various public APIs
- UI inspired by Cricbuzz
- Built with modern web technologies