require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Game = require('./models/Game');
const connectDB = require('./config/db');

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Game.deleteMany({});

    // Create a test developer
    const developer = new User({
      name: 'IndieGamer Studios',
      email: 'dev@indigamer.com',
      password: 'testpassword123',
      role: 'developer',
    });
    await developer.save();

    // Create test games
    const games = [
      {
        title: 'Bus Simulation',
        description: 'An epic pixelated adventure in learning how to drive a bus and nice driving experience.',
        genres: ['Adventure', 'Indie', 'Simulation'],
        releaseDate: new Date('2025-06-15'),
        developerId: developer._id,
        screenshots: [
          '/images/bus_1.png',
          '/images/bus_2.png',
          '/images/bus_3.png'
        ],
        trailer: 'https://youtu.be/K9hkvb5MlTg?si=mOU_e2yt7aJKeqKO',
        storeLinks: {
          steam: 'https://store.steampowered.com',
          itch: 'https://itch.io',
        },
        currentPrice: 11.99,
        averageRating: 4.4,
        totalReviews: 120,
        isFeatured: true,
      },
      {
        title: 'My Tom',
        description: 'Talking cat which responds to your command and repeat what you say.',
        genres: ['Action'],
        releaseDate: new Date('2025-05-20'),
        developerId: developer._id,
        screenshots: [
          '/images/tom_1.png',
          '/images/tom_2.png',
          '/images/tom_3.png'
        ],
        trailer: 'https://youtu.be/seqpPgxQpiw?si=G8KzEyT72SEYUQJp',
        storeLinks: {
          steam: 'https://store.steampowered.com',
        },
        currentPrice: 27.99,
        averageRating: 4.2,
        totalReviews: 249,
        isFeatured: true,
      },
      {
        title: 'Among Us',
        description: 'Explore defeat imposter and win as a team of 10.',
        genres: ['Simulation', 'Fantasy','Multiplayer'],
        releaseDate: new Date('2025-04-10'),
        developerId: developer._id,
        screenshots: [
          '/images/among_1.png',
          '/images/among_2.png',
          '/images/among_3.png'
        ],
        trailer: 'https://youtu.be/CermGp8bwFE?si=iJ-YAI9x9GPArBBG',
        storeLinks: {
          steam: 'https://store.steampowered.com',
          epic: 'https://epicgames.com',
        },
        currentPrice: 24.99,
        averageRating: 4.7,
        totalReviews: 180,
        isFeatured: false,
      },
      {
        title: 'Level Devil',
        description: 'Brain-teasing that will challenge your mind and test your logical skills.',
        genres: ['Logic', 'Casual'],
        releaseDate: new Date('2025-03-15'),
        developerId: developer._id,
        screenshots: [
          '/images/devil_1.png',
          '/images/devil_2.png',
          '/images/devil_3.png'
        ],
        trailer: 'https://youtu.be/xukvCkhuovo?si=64y9sheggQlZixWd',
        storeLinks: {
          itch: 'https://itch.io',
        },
        currentPrice: 4.99,
        averageRating: 4.6,
        totalReviews: 95,
        isFeatured: false,
      },
      {
        title: 'BGMI',
        description: 'Build your team, manage resources, and conquer the map in this strategic masterpiece.',
        genres: ['Strategy', 'Simulation','Multiplayer'],
        releaseDate: new Date('2025-02-20'),
        developerId: developer._id,
        screenshots: [
          '/images/bgmi_3.png',
          '/images/bgmi_1.png',
          '/images/bgmi_2.png'
        ],
        trailer: 'https://youtu.be/Oy5RuTIKi04?si=nn2h6m04q5yCD_AR',
        storeLinks: {
          steam: 'https://store.steampowered.com',
          epic: 'https://epicgames.com',
        },
        currentPrice: 29.99,
        averageRating: 4.4,
        totalReviews: 200,
        isFeatured: true,
      },
      {
        title: 'Retro Racing',
        description: 'Classic arcade racing with neon vibes, power-ups, and competitive multiplayer action.',
        genres: ['Racing', 'Arcade'],
        releaseDate: new Date('2025-01-30'),
        developerId: developer._id,
        screenshots: [
          '/images/race_1.png',
          '/images/race_2.png',
          '/images/race_3.png'
        ],
        trailer: 'https://youtu.be/TywPjj1wnqY?si=gPK2kVY16ko7kcud',
        storeLinks: {
          steam: 'https://store.steampowered.com',
        },
        currentPrice: 24.99,
        averageRating: 4.3,
        totalReviews: 340,
        isFeatured: false,
      },

      //adding 2 games
      {
        title: 'Asphalt Racing',
        description: 'Classic arcade racing, power-ups, and competitive multiplayer action.',
        genres: ['Racing', 'Arcade'],
        releaseDate: new Date('2024-11-30'),
        developerId: developer._id,
        screenshots: [
          '/images/asphalt_1.png',
          '/images/asphalt_2.png',
          '/images/asphalt_3.png'
        ],
        trailer: 'https://youtu.be/rH-eZd01NEQ?si=6KgOQ8FTjLGQzS9s',
        storeLinks: {
          steam: 'https://store.steampowered.com',
        },
        currentPrice: 31.99,
        averageRating: 4.9,
        totalReviews: 127,
        isFeatured: false,
      },

      {
        title: 'Free Fire',
        description: 'Classic matches, power-ups, and competitive multiplayer action.',
        genres: ['Multiplayer', 'Arcade'],
        releaseDate: new Date('2019-11-30'),
        developerId: developer._id,
        screenshots: [
          '/images/free_1.png',
          '/images/free_2.png',
          '/images/free_3.png'
        ],
        trailer: 'https://youtu.be/oq2Rz2I11l0?si=Ry6OlkTYZpmkhfZH',
        storeLinks: {
          steam: 'https://store.steampowered.com',
        },
        currentPrice: 31.99,
        averageRating: 4.9,
        totalReviews: 127,
        isFeatured: false,
      },

    ];

    
    
    await Game.insertMany(games);

    console.log('✅ Database seeded successfully!');
    console.log(`✅ Created 1 developer and 6 games`);
    console.log(`\n📧 Developer Account:`);
    console.log(`Email: dev@indigamer.com`);
    console.log(`Password: testpassword123`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
