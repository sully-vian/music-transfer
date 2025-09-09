# Music Transfer

This repo contains code for an static website that allows users to look up for a song and get a list of the urls to stream it from various platforms.

The user will search for a song by providing its title and artist or album. arequest will be sent to the music brainz api to get the song's metadata, including its unique identifier (MBID). Then, using the MBID, the application will query the various music platform APIs to retrieve the streaming URLs for that specific song.

Targeted platforms are:

- Youtube Music
- Spotify
- Apple Music
- Deezer
- Tidal
- Soundcloud
- Amazon Music
- Napster
