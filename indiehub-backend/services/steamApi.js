const axios = require('axios');

const STEAM_API_URL = 'https://store.steampowered.com/api/appdetails';

const getSteamGameData = async (appId) => {
  try {
    const response = await axios.get(STEAM_API_URL, {
      params: {
        appids: appId,
        json: 1,
      },
    });

    const gameData = response.data[appId];

    if (!gameData.success) {
      throw new Error('Failed to fetch Steam data');
    }

    const data = gameData.data;

    return {
      title: data.name,
      description: data.short_description,
      genres: data.genres ? data.genres.map(g => g.description) : [],
      releaseDate: data.release_date ? new Date(data.release_date.date) : null,
      screenshots: data.screenshots ? data.screenshots.slice(0, 5).map(s => s.path_full) : [],
      trailer: data.movies ? data.movies[0]?.webm?.max : '',
      currentPrice: data.price_overview ? data.price_overview.final / 100 : 0,
      storeLinks: {
        steam: `https://steampowered.com/app/${appId}`,
      },
    };
  } catch (error) {
    console.error('Steam API error:', error.message);
    throw new Error('Failed to fetch game data from Steam');
  }
};

module.exports = {
  getSteamGameData,
};
