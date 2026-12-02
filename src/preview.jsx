// Halaman pratinjau KHUSUS PENGEMBANGAN untuk uji tampilan responsif (prompt 12).
// Dibuka lewat `npm run dev` → /preview.html?screen=game&lang=en. Tidak ikut build produksi
// (build hanya memakai index.html).
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Header } from './App.jsx';
import AgeGate from './AgeGate.jsx';
import Setup from './Setup.jsx';
import Game from './Game.jsx';
import RulesModal from './RulesModal.jsx';
import { LangProvider } from './i18n.js';
import './styles.css';

const q = new URLSearchParams(location.search);
const screen = q.get('screen') ?? 'game';
const lang = q.get('lang') === 'en' ? 'en' : 'id';
try {
  localStorage.setItem('utc-rules-seen', '1'); // popup aturan tidak menutupi pratinjau
} catch {
  // abaikan
}

const setup = {
  players: [{ name: 'Ani', color: '#c2185b', symbol: '♥', clothes: 4 }, { name: 'Budi', color: '#2a9d8f', symbol: '★', clothes: 3 }],
  level: 3, limits: ['ciuman', 'buka-pakaian', 'sentuhan-kulit', 'suhu', 'petting', 'tangan', 'oral', 'penetrasi'],
  safeWord: 'Pisang', boardCode: 'K7PX2M',
};
const saved = (queue) => ({
  setup, boardCode: setup.boardCode, level: 3, turn: 0, peak: 5, bonus: false, dice: 4,
  players: [{ ...setup.players[0], pos: 57 }, { ...setup.players[1], pos: 49 }], dares: {}, used: [], queue,
});
const snakeCard = { id: 1, kind: 'snake', step: 6, tags: ['petting'], sec: 45,
  text: '{p} boleh menggigit lembut paha dalammu sambil kamu tidak boleh bergerak selama 45 detik (dalam batas kata aman)',
  textEn: '{p} may gently bite your inner thigh while you\'re not allowed to move for 45 seconds (within your safe word)' };

const noop = () => {};
const withHeader = (el, showRules = false) => (<><Header showRules={showRules} onRules={noop} onExit={noop} />{el}</>);
const SCREENS = {
  gate: <AgeGate onEnter={noop} />,
  setup: withHeader(<Setup onStart={noop} />, true),
  game: withHeader(<Game setup={setup} saved={saved([])} onExit={noop} />),
  card: withHeader(<Game setup={setup} saved={saved([snakeCard])} onExit={noop} />),
  rules: withHeader(<RulesModal open onClose={noop} level={3} limits={setup.limits} safeWord="Pisang" />, true),
};

createRoot(document.getElementById('root')).render(<LangProvider initial={lang}>{SCREENS[screen] ?? SCREENS.game}</LangProvider>);
