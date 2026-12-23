import { useState } from 'react';
import { discography, type Album } from '../data/discography';
import { AlbumImage } from './AlbumImage';
import { Panel } from './Panel';

type AlbumDrawerProps = {
  album: Album;
  onClose: () => void;
  onAlbum: (album: Album) => void;
};

export function AlbumDrawer({ album, onClose, onAlbum }: AlbumDrawerProps) {
  return (
    <Panel title={album.title + ' tracklist'} onClose={onClose}>
      <div className="album-intro">
        <AlbumImage key={album.title} album={album} />
        <div>
          <small>
            {album.year} · {album.kind} · {album.tracks.length} tracks
          </small>
          <h2>{album.title}</h2>
          <p>{album.label}</p>
          <a
            href={'https://music.apple.com/in/album/' + album.apple}
            target="_blank"
            rel="noreferrer"
          >
            Listen on Apple Music
          </a>
        </div>
      </div>
      <div className="projects">
        {discography.map((item) => (
          <button
            key={item.title}
            aria-pressed={item === album}
            onClick={() => onAlbum(item)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <Tracklist key={album.title} album={album} />
      <a
        className="source-link"
        href={album.source}
        target="_blank"
        rel="noreferrer"
      >
        Release credits
      </a>
    </Panel>
  );
}

function Tracklist({ album }: { album: Album }) {
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState<number | null>(null);
  const filtered = album.tracks
    .map((t, i) => ({ t, i }))
    .filter(({ t }) =>
      [t.title, t.features, t.producer]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    );

  return (
    <>
      <input
        type="search"
        aria-label="Search tracks and credits"
        placeholder="Search tracks and credits"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setTrack(null);
        }}
      />
      {filtered.map(({ t, i }) => {
        const search = encodeURIComponent('Seedhe Maut ' + t.title);
        return (
          <div className="track" key={i}>
            <button
              aria-expanded={track === i}
              onClick={() => setTrack(track === i ? null : i)}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              <span className="track-title">
                {t.title}
                {t.features && <small>With {t.features}</small>}
              </span>
              <span>{t.duration === '—' ? '' : t.duration}</span>
              <span aria-hidden="true">{track === i ? '−' : '+'}</span>
            </button>
            {track === i && (
              <div className="track-detail">
                {t.producer !== '—' && <p>Production by {t.producer}</p>}
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={'https://open.spotify.com/search/' + search}
                >
                  Spotify
                </a>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={
                    'https://www.youtube.com/results?search_query=' + search
                  }
                >
                  YouTube
                </a>
              </div>
            )}
          </div>
        );
      })}
      {!filtered.length && (
        <p role="status">No matches. Try another title or name.</p>
      )}
    </>
  );
}
