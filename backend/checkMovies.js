import mongoose from 'mongoose';
import Movie from './models/Movie.js';
import dotenv from 'dotenv';
dotenv.config();

async function checkMovies() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const movies = await Movie.find({}).select('title show_date status featured');
    console.log('All movies in database:');
    movies.forEach(movie => {
      console.log(`Title: ${movie.title}, Show Date: ${movie.show_date}, Status: ${movie.status}, Featured: ${movie.featured}`);
    });

    const futureMovies = await Movie.find({
      status: 'active',
      show_date: { $gte: new Date() }
    }).select('title show_date status featured');
    console.log('\nMovies with future dates:');
    futureMovies.forEach(movie => {
      console.log(`Title: ${movie.title}, Show Date: ${movie.show_date}, Status: ${movie.status}, Featured: ${movie.featured}`);
    });

    console.log('\nCurrent date:', new Date());

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkMovies();
