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

## Current state

Inputting a song title and artist will return a list of matching songs from the music brainz database, along with their metadata.

Very difficult to coordinate the different platforms APIs, especially with authentication. The music brainz API gives out way too many results for a given search, and it's hard to determine which one is the correct one.
