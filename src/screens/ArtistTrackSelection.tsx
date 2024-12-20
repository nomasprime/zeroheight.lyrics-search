import * as React from 'react';
import escapeStringRegexp from 'escape-string-regexp';

import { useArtistTracks } from '../hooks/useArtistTracks.tsx';

function ArtistTrackSelection() {
  const artists: {[key: string]: string} = {
    'cc197bad-dc9c-440d-a5b5-d52ba2e14234': 'Coldplay',
    '8b477559-946e-4ef2-9fe1-446cff8fdd79': 'Natasha Bedingfield',
    '27bc6f5b-4585-49ab-8d7d-c62b59f5f010': 'Becky Hill',
    'c0ef2ba5-a7b7-40ea-bd27-30acccfcac11': 'Lauv',
    '4757df70-6c3e-46b8-99c0-a68644595c9a': 'Julia Michaels'
  };

  const [artist, setArtist] = React.useState(Object.keys(artists)[0]);
  const { artistTracks } = useArtistTracks(artist);
  let track = artistTracks[0];
  const [lyrics, setLyrics] = React.useState('');
  const [search, setSearch] = React.useState('');

  const handleClick = async () => {
    const data = await fetch(
      `https://api.lyrics.ovh/v1/${encodeURIComponent(artists[artist])}/${encodeURIComponent(track)}`
    );

    const json = await data.json();
    setLyrics(json.lyrics);
  };

  let html: string = lyrics;
  let number: number = 0;

  if (search) {
    let escapedSearch: string;
    escapedSearch = escapeStringRegexp(search);

    html = lyrics.replace(new RegExp(escapedSearch.replace(/ /g, '\\s+'), 'gi'),
      (match: string) => {
        if (match) number++;
        return `<strong>${match}</strong>`
      }
    );
  }

  html = html.replace(/\n/g, '<br />');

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
            <option key={value} value={value}>{name}</option>
          ))}
        </select>
      </div>

      <div className="custom-select">
        <select
          name="tracks"
          id="tracks"
          onChange={(e) => {track = e.currentTarget.value}}
        >
          {artistTracks.map((trackName) => (
            <option key={trackName} value={trackName}>{trackName}</option>
          ))}
        </select>
      </div>

      <button onClick={handleClick}>Get the lyrics</button>

      {lyrics && (
        <div className="custom-div">
          <input className="custom-input" type="text" placeholder="Search lyrics..." onChange={(e) => setSearch(e.currentTarget.value)} />
          <span className="custom-span">{number}</span>
          <div dangerouslySetInnerHTML={{__html: html}} />
        </div>
      )}
    </>
  );
}

export default ArtistTrackSelection;
