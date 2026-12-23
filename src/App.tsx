import { useState } from 'react';
import { discography, type Album } from './data/discography';
import { duo, photos } from './data/duo';
import { engineering, studios } from './data/studios';
import { AlbumImage } from './components/AlbumImage';
import { AlbumDrawer } from './components/AlbumDrawer';
import { Panel } from './components/Panel';

const services = [
  ['Spotify', 'https://open.spotify.com/artist/2oBG74gAocPMFv6Ij9ykdo'],
  ['Apple Music', 'https://music.apple.com/in/artist/seedhe-maut/1246145582'],
  ['YouTube', 'https://www.youtube.com/@SeedheMaut'],
];
const official = 'https://www.seedhemaut.com/';
const merch = 'https://maal.seedhemaut.com/';
const links = [
  ...services,
  ['Instagram', 'https://www.instagram.com/seedhemaut/'],
  ['Official site', official],
  ['MAAL', merch],
];
const sections = [
  ['duo', 'The duo'],
  ['discography', 'Discography'],
  ['studios', 'Collaborators'],
  ['world', 'Tour & merch'],
];

function Poster() {
  const [panel, setPanel] = useState<'menu' | 'listen' | null>(null);
  const [mode, setMode] = useState(false);
  const close = () => setPanel(null);
  const navigation = sections.map(([id, label]) => (
    <a key={id} href={`#${id}`} onClick={close}>
      {label}
    </a>
  ));

  return (
    <section id="top" className={mode ? 'hero maut-mode' : 'hero'}>
      <header>
        <a href="#top" aria-label="Seedhe Maut home">
          <img className="logo" src="/images/mark.svg" alt="" />
        </a>
        <nav aria-label="Main">{navigation}</nav>
        <button
          className="listen"
          onClick={() => setPanel('listen')}
          aria-haspopup="dialog"
        >
          <span className="play" aria-hidden="true" />
          Listen now
        </button>
        <button
          className="menu"
          onClick={() => setPanel('menu')}
          aria-haspopup="dialog"
        >
          Menu
        </button>
      </header>
      <h1 aria-label="Seedhe Maut">
        <img src="/images/SEEDHE.svg" alt="Seedhe" />
        <img src="/images/MAUT.svg" alt="Maut" />
      </h1>
      <div className="crowd" />
      <img
        className="stage"
        src="/images/stage.webp"
        alt="Calm and Encore ABJ performing live"
        fetchPriority="high"
      />
      <img className="tag" src="/images/tag.webp" lang="hi" alt="सीधे मौत" />
      <div className="bottom">
        <a href="#duo">
          <span aria-hidden="true">↓</span> Scroll to explore
        </a>
        <button aria-pressed={mode} onClick={() => setMode(!mode)}>
          Maut mode <span className="switch" />
        </button>
      </div>
      {panel && (
        <Panel title={panel === 'menu' ? 'Menu' : 'Listen on'} onClose={close}>
          <nav className="panel-links">
            {panel === 'menu'
              ? navigation
              : services.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={close}
                  >
                    {name}
                  </a>
                ))}
          </nav>
        </Panel>
      )}
    </section>
  );
}

function Duo() {
  const [photo, setPhoto] = useState(0);
  const move = (step: number) =>
    setPhoto((index) => (index + step + photos.length) % photos.length);
  return (
    <section className="duo section" id="duo" aria-label="The duo">
      <div className="gallery">
        <button
          className="photo"
          aria-label="Show next live photo"
          onClick={() => move(1)}
        >
          {photos.map(({ src, alt }, i) => (
            <img
              key={src}
              src={src}
              alt={alt}
              loading="lazy"
              aria-hidden={i !== photo}
            />
          ))}
        </button>
        <div className="controls">
          <button aria-label="Previous photograph" onClick={() => move(-1)}>
            ←
          </button>
          <span aria-live="polite">
            {photo + 1} / {photos.length}
          </span>
          <button aria-label="Next photograph" onClick={() => move(1)}>
            →
          </button>
        </div>
      </div>
      <div className="members">
        <p>New Delhi, India</p>
        {duo.map((member) => (
          <article key={member.name}>
            <h2>{member.name}</h2>
            <p>
              {member.real} · {member.role}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Archive() {
  const [album, setAlbum] = useState<Album | null>(null);
  return (
    <section id="discography" className="archive section">
      <h2>Discography</h2>
      <div className="records">
        {discography.map((item) => (
          <button
            key={item.title}
            onClick={() => setAlbum(item)}
            aria-haspopup="dialog"
            aria-label={`Open ${item.title} tracklist`}
          >
            <span className="cover">
              <AlbumImage album={item} />
            </span>
            <span className="record-name">
              {item.title}
              <small>{item.year}</small>
            </span>
          </button>
        ))}
      </div>
      {album && (
        <AlbumDrawer
          album={album}
          onClose={() => setAlbum(null)}
          onAlbum={setAlbum}
        />
      )}
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip sr-only focus:not-sr-only" href="#discography">
        Skip to discography
      </a>
      <main>
        <Poster />
        <Duo />
        <Archive />
        <section className="credits section" id="studios">
          <div className="credits-title">
            <h2>Collaborators</h2>
            <img src="/images/audience.webp" alt="" loading="lazy" />
          </div>
          <div className="names">
            {[...studios, engineering].map((studio) => (
              <article key={studio.name}>
                <h3>{studio.name}</h3>
                <p>{studio.note}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="world section"
          id="world"
          aria-label="Tour and merch"
        >
          <a href={official} target="_blank" rel="noreferrer">
            SMX world tour <span>→</span>
          </a>
          <a href={merch} target="_blank" rel="noreferrer">
            MAAL merch <span>→</span>
          </a>
          <div className="crowd" />
        </section>
      </main>
      <footer>
        <div className="footer-links">
          {links.map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noreferrer">
              {label}
            </a>
          ))}
        </div>
        <p>Independent fan tribute</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
