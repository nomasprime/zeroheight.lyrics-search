import * as React from 'react';

import { useArtistTracks, useTrackLyrics } from '../hooks/useArtistTracks';

function ArtistTrackSelection() {
  const artists = {
    'cc197bad-dc9c-440d-a5b5-d52ba2e14234': 'Coldplay',
    '8b477559-946e-4ef2-9fe1-446cff8fdd79': 'Natasha Bedingfield',
    '27bc6f5b-4585-49ab-8d7d-c62b59f5f010': 'Becky Hill',
    'c0ef2ba5-a7b7-40ea-bd27-30acccfcac11': 'Lauv',
    '4757df70-6c3e-46b8-99c0-a68644595c9a': 'Julia Michaels',
  };

  const [artist, setArtist] = React.useState(Object.keys(artists)[0]);
  const [track, setTrack] = React.useState('');

  const { trackNames } = useArtistTracks(artist);
  // const { lyrics } = useTrackLyrics({ artist: artists[artist], track });

  return (
    <>
      <h1>Lyric detective</h1>
      <p>
        Get the lyrics from your favourite artists, and see how much they use a
        certain word
      </p>

      <div className="custom-select">
        <select
          name="artist"
          id="artist"
          onChange={(e) => setArtist(e.currentTarget.value)}
        >
          {Object.entries(artists).map(([value, name]) => (
            <option value={value}>{name}</option>
          ))}
        </select>
      </div>

      <div className="custom-select">
        <select
          name="tracks"
          id="tracks"
          onChange={(e) => setTrack(e.currentTarget.value)}
        >
          {trackNames.map((trackName) => (
            <option value={trackName}>{trackName}</option>
          ))}
        </select>
      </div>

      <button onClick={() => {}}>Get the lyrics</button>
    </>
  );
}

export default ArtistTrackSelection;
