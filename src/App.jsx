import { useEffect, useState } from 'react';
import AgeGate from './AgeGate.jsx';
import Setup from './Setup.jsx';
import Game from './Game.jsx';
import SoundToggle from './SoundToggle.jsx';
import RulesModal from './RulesModal.jsx';
import Icon from './Icon.jsx';
import LangSwitch from './LangSwitch.jsx';
import { loadGame, clearSave, timeAgo } from './save.js';
import { useLang } from './i18n.js';
import * as sound from './sound.js';

const AGE_KEY = 'utc-age-ok';
const readAge = () => {
  try {
    return localStorage.getItem(AGE_KEY) === '1';
  } catch {
    return false;
  }
};
const writeAge = (v) => {
  try {
    if (v) localStorage.setItem(AGE_KEY, '1');
    else localStorage.removeItem(AGE_KEY);
  } catch {
    // penyimpanan diblokir: gerbang akan muncul lagi
  }
};

function useOnline() {
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine));
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return online;
}

// Header aplikasi (juga dipakai halaman pratinjau pengembangan)
export function Header({ showRules, onRules, onExit }) {
  const { t } = useLang();
  const online = useOnline();
  return (
    <header className="topbar">
      <h1><Icon name="logo" /> <span className="title-text">{t('appTitle')}</span></h1>
      <div className="top-right">
        {!online && <span className="offline" role="status"><i /> <span className="offline-text">{t('offline')}</span></span>}
        <LangSwitch />
        {showRules && (
          <button className="ghost icon-btn" onClick={onRules} aria-label={t('header.rules')} title={t('header.rules')}>
            <Icon name="book" />
          </button>
        )}
        <SoundToggle />
        <button className="ghost small" onClick={onExit}>{t('header.exit')}</button>
      </div>
    </header>
  );
}

// Layar "Lanjutkan permainan?" saat ada simpanan
function Resume({ data, onContinue, onNew }) {
  const { lang, t } = useLang();
  const [a, b] = data.players;
  return (
    <div className="center">
      <div className="glass box">
        <div className="logo"><Icon name="logo" size="3rem" /></div>
        <h2>{t('resume.title')}</h2>
        <p className="muted">{t('resume.saved', { when: timeAgo(data.savedAt, Date.now(), lang) })}</p>
        <ul className="resume-list">
          <li><span style={{ color: a.color }}>{a.symbol}</span> <b>{a.name}</b> — {t('resume.square', { n: a.pos })}</li>
          <li><span style={{ color: b.color }}>{b.symbol}</span> <b>{b.name}</b> — {t('resume.square', { n: b.pos })}</li>
          <li>{t('resume.reached')}: <b>{data.peak ? t('steps')[data.peak - 1] : t('start')}</b></li>
        </ul>
        <div className="row">
          <button onClick={onContinue}>{t('resume.continue')}</button>
          <button className="ghost" onClick={onNew}>{t('resume.new')}</button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [ok, setOk] = useState(readAge);
  const [saved, setSaved] = useState(() => loadGame());
  const [setup, setSetup] = useState(null);
  const [resumeData, setResumeData] = useState(null);
  const [rulesOpen, setRulesOpen] = useState(false);

  // Setiap tombol yang aktif berbunyi klik
  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest?.('button:not(:disabled)')) sound.click();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  function enter() {
    writeAge(true);
    sound.unlock(); // klik "Masuk" membuka kunci audio browser
    setOk(true);
  }

  // Keluar: hapus konfirmasi usia dan progres yang tersimpan di perangkat ini
  function leave() {
    writeAge(false);
    clearSave();
    sound.stopMusic();
    setSaved(null);
    setSetup(null);
    setResumeData(null);
    setOk(false);
  }

  function exitGame() {
    clearSave();
    setSetup(null);
    setResumeData(null);
  }

  if (!ok) return <AgeGate onEnter={enter} />;

  let screen;
  if (setup) {
    screen = <Game key={resumeData ? 'resume' : setup.boardCode} setup={setup} saved={resumeData} onExit={exitGame} />;
  } else if (saved) {
    screen = (
      <Resume
        data={saved}
        onContinue={() => {
          sound.unlock();
          setResumeData(saved);
          setSetup(saved.setup);
          setSaved(null);
        }}
        onNew={() => {
          clearSave();
          setSaved(null);
        }}
      />
    );
  } else {
    screen = <Setup onStart={(s) => { setResumeData(null); setSetup(s); }} />;
  }

  return (
    <>
      <Header showRules={!setup} onRules={() => setRulesOpen(true)} onExit={leave} />
      {screen}
      <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </>
  );
}
