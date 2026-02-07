require("dotenv").config();
const mongoose = require("mongoose");
const Song = require("../models/Song");
const Playlist = require("../models/Playlist");

const songs = [
  { name: "J'm'e FPM", artist_name: "TriFace", releasedate: "2004-12-17", duration: "3:03", durationSeconds: 183, cover: "https://usercontent.jamendo.com?type=album&id=24&width=300&trackid=168" },
  { name: "Mind Asylum", artist_name: "Skaut", releasedate: "2004-12-18", duration: "3:03", durationSeconds: 183, cover: "https://usercontent.jamendo.com?type=album&id=24&width=300" },
  { name: "Apologies", artist_name: "TriFace", releasedate: "2004-12-17", duration: "3:03", durationSeconds: 183, cover: "https://usercontent.jamendo.com?type=album&id=24&width=300" },
  { name: "Believer", artist_name: "Imagine Dragons", releasedate: "2017-02-01", duration: "4:30", durationSeconds: 270, cover: "https://i.scdn.co/image/ab67616d0000b273a466c9d6c7a3c7bbdc0e87f3" },
  { name: "Faded", artist_name: "Alan Walker", releasedate: "2015-12-03", duration: "5:30", durationSeconds: 330, cover: "https://i.scdn.co/image/ab67616d0000b2733c6c8b9a43d1d93e4aaf0e65" },
  { name: "Shape of You", artist_name: "Ed Sheeran", releasedate: "2017-03-17", duration: "4:32", durationSeconds: 272, cover: "https://i.scdn.co/image/ab67616d0000b273ba0e0bdfd8f5b1dc3c6d1c8e" },
  { name: "Blinding Lights", artist_name: "The Weeknd", releasedate: "2020-03-20", duration: "3:22", durationSeconds: 202, cover: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36" },
  { name: "Levitating", artist_name: "Dua Lipa", releasedate: "2020-10-01", duration: "3:23", durationSeconds: 203, cover: "https://i.scdn.co/image/ab67616d0000b273e419ccba0baa8bd3d2a0c2fd" },
  { name: "Save Your Tears", artist_name: "The Weeknd", releasedate: "2021-01-05", duration: "3:36", durationSeconds: 216, cover: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36" },
  { name: "Stay", artist_name: "The Kid LAROI", releasedate: "2021-07-09", duration: "2:21", durationSeconds: 141, cover: "https://i.scdn.co/image/ab67616d0000b273d0a2d0d26c1a8a8b8b8b8b8b" },
  { name: "Heat Waves", artist_name: "Glass Animals", releasedate: "2020-06-29", duration: "3:58", durationSeconds: 238, cover: "https://i.scdn.co/image/ab67616d0000b273d0a2d0d26c1a8a8b8b8b8b8b" },
];

const playlists = [
  { label: "Workout", img: "https://media.istockphoto.com/id/904837138/vector/folded-white-paper-heart-icon-with-shadow-on-red-background-minimal-flat-red-love-symbol.jpg?s=170667a&w=0&k=20&c=CmncVqn5htsD8x6ENBt2bLnhyUluMJuD8VpZbPEwHWE=" },
  { label: "Chill", img: "https://media.istockphoto.com/id/1073941846/vector/3d-sound-waves-with-colored-dots-big-data-abstract-visualization.jpg?s=612x612&w=0&k=20&c=duxGn_eTDtlYqKyLvv0OAHibwv0dA5xRU3TGQEgGjwQ=" },
  { label: "Happy", img: "https://thumbs.dreamstime.com/b/cassette-tape-eighties-inspired-retro-colors-vintage-music-theme-blended-modern-art-deep-space-elements-featuring-mix-414923588.jpg" },
  { label: "Relaxing", img: "https://media.istockphoto.com/id/636342222/photo/man-running-outdoors.jpg?s=612x612&w=0&k=20&c=i-igbJRtN_-xux2ErLQMNUBQ9ekRsMxTymv_5TlVJgU=" },
  { label: "Rock", img: "https://media.istockphoto.com/id/958707426/vector/monochrome-antique-hipster-vintage-label-badge-crest-rock-and-roll-for-flyer-poster-logo-or-t.jpg?s=1024x1024&w=is&k=20&c=bES_zaAIR4z4IcvRQQeUq9fjcc7pGGxzuV_2Hi_ziS4=" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/synthesia");
    await Song.deleteMany({});
    await Playlist.deleteMany({});

    const insertedSongs = await Song.insertMany(songs);
    const songIds = insertedSongs.map((s) => s._id);

    const playlistsWithSongs = playlists.map((p, i) => ({
      ...p,
      songIds: songIds.slice(i * 2, i * 2 + 3),
    }));
    const insertedPlaylists = await Playlist.insertMany(playlistsWithSongs);
    for (let i = 0; i < insertedPlaylists.length; i++) {
      await Song.updateMany(
        { _id: { $in: playlistsWithSongs[i].songIds } },
        { $addToSet: { playlistIds: insertedPlaylists[i]._id } }
      );
    }

    console.log("Seed done: songs and playlists created.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
