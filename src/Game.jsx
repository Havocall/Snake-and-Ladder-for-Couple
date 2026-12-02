import { useEffect, useRef, useState } from 'react';
import Board from './Board.jsx';
import Timer from './Timer.jsx';
import Dice3D from './Dice3D.jsx';
import Icon from './Icon.jsx';
import RulesModal from './RulesModal.jsx';
import { move, collision, bezierPoint, snakeCurve, allowedStep, stepLabel, MAX_STEP } from './game.js';
import { dealBoard, fill, cardText, DEFAULT_LIMITS } from './cards.js';
import { useLang } from './i18n.js';
import { cardsForLanding, chooseTruthDare, nextPeak, hotDiceIndex } from './turn.js';
import { generateBoard } from './boardGen.js';
import { makeSeed } from './rng.js';
import { rollHotDice, diceFaces } from './hotDice.js';
import { saveGame } from './save.js';
import * as sound from './sound.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const rand6 = () => 1 + Math.floor(Math.random() * 6);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const CARD_ICON = {
  dare: 'fire', snake: 'snake', ladder: 'ladder', truth: 'chat', truthdare: 'question', hotdice: 'dice', together: 'together', win: 'crown',
};
const EVADABLE = ['dare', 'snake', 'truth', 'hotdice', 'truthdare'];

const stripFrom = (ps, idx, n) => ps.map((p, j) => (j === idx ? { ...p, clothes: Math.max(0, p.clothes - n) } : p));

const RULES_KEY = 'utc-rules-seen';
const rulesSeen = () => {
  try {
    return localStorage.getItem(RULES_KEY) === '1';
  } catch {
    return true; // penyimpanan diblokir: jangan memaksa popup tiap kali
  }
};

// Dadu Panas: aksi × bagian tubuh × durasi. Boleh lempar ulang sekali.
function HotDice({ idx, limits, onResult }) {
  const { lang, t } = useLang();
  const [faces, setFaces] = useState(['?', '?', '?']);
  const [rolling, setRolling] = useState(false);
  const [rerolls, setRerolls] = useState(1);
  const [done, setDone] = useState(false);
  const pools = diceFaces(idx, lang);

  async function roll() {
    setRolling(true);
    setDone(false);
    onResult(null);
    sound.hotDice();
    for (let i = 0; i < 12; i++) {
      setFaces(pools.map(pick));
      await wait(80 + i * 8);
    }
    const r = rollHotDice(idx, limits);
    setFaces(lang === 'en' ? [r.actionEn, r.partEn, `${r.sec}s`] : [r.action, r.part, `${r.sec} dtk`]);
    setRolling(false);
    setDone(true);
    onResult(r);
  }

  return (
    <div className="hot">
      <div className="hot-faces" aria-live="polite">
        {faces.map((f, i) => (
          <span key={i} className={`hot-face ${rolling ? 'spin' : ''}`}>{f}</span>
        ))}
      </div>
      {!done && !rolling && <button onClick={roll}><Icon name="dice" /> {t('hot.roll')}</button>}
      {done && rerolls > 0 && (
        <button className="ghost small" onClick={() => { setRerolls((n) => n - 1); roll(); }}>
          <Icon name="refresh" /> {t('hot.reroll', { n: rerolls })}
        </button>
      )}
    </div>
  );
}

// saved: data dari loadGame() untuk melanjutkan permainan, atau null untuk game baru
export default function Game({ setup, saved = null, onExit }) {
  const { lang, t } = useLang();
  const limits = setup.limits ?? DEFAULT_LIMITS;
  const fresh = () => setup.players.map((p) => ({ ...p, pos: 1 }));
  const [level, setLevel] = useState(saved?.level ?? setup.level);
  const [board, setBoard] = useState(() => generateBoard(saved?.boardCode ?? setup.boardCode));
  const [dares, setDares] = useState(() => saved?.dares ?? dealBoard(board.dares, setup.level, limits));
  const [players, setPlayers] = useState(() => saved?.players ?? fresh());
  const [turn, setTurn] = useState(saved?.turn ?? 0);
  const [dice, setDice] = useState(saved?.dice ?? 6);
  const [spins, setSpins] = useState(0);
  const [busy, setBusy] = useState(false);
  const [queue, setQueue] = useState(saved?.queue ?? []);
  const [bonus, setBonus] = useState(saved?.bonus ?? false);
  const [paused, setPaused] = useState(false);
  const [timerDone, setTimerDone] = useState(null);
  const [override, setOverride] = useState(null);
  const [climbing, setClimbing] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(() => !rulesSeen());
  // Langkah tertinggi yang sudah diselesaikan pasangan; kartu tidak boleh melampaui peak + 1
  const [peak, setPeak] = useState(saved?.peak ?? 0);
  const used = useRef(new Set(saved?.used ?? []));
  const uid = useRef(Math.max(0, ...(saved?.queue ?? []).map((c) => c.id ?? 0)));

  const me = players[turn], partner = players[1 - turn];
  const card = queue[0];
  const ctx = () => ({ level, peak, limits, used: used.current, dares });
  const withId = (c) => ({ ...c, id: ++uid.current });
  const setPos = (i, pos) => setPlayers((ps) => ps.map((p, j) => (j === i ? { ...p, pos } : p)));
  const snapshot = (over = {}) => ({
    setup, boardCode: board.code, level, players, turn, peak, bonus, dares, used: [...used.current], queue, dice, ...over,
  });

  // Simpan otomatis setiap keadaan stabil (tidak saat animasi berjalan)
  useEffect(() => {
    if (!busy) saveGame(snapshot());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busy, players, turn, peak, bonus, queue, level, dares, board]);

  function closeRules() {
    setRulesOpen(false);
    try {
      localStorage.setItem(RULES_KEY, '1');
    } catch {
      // penyimpanan diblokir, tidak masalah
    }
  }

  function endTurn(keep) {
    setBonus(keep);
    if (!keep) setTurn((t) => 1 - t);
  }

  // Pion meluncur mengikuti badan ular dari kepala ke ekor
  async function slideDown(head, tail, idx) {
    const c = snakeCurve(head, tail);
    for (let i = 0; i <= 40; i++) {
      setOverride({ idx, ...bezierPoint(c, i / 40) });
      await wait(30);
    }
    setOverride(null);
    setPos(idx, tail);
  }

  async function roll() {
    if (busy || card || paused) return;
    setBusy(true);
    sound.roll();
    setSpins((s) => s + 1);
    for (let k = 0; k < 6; k++) {
      setDice(rand6());
      await wait(90);
    }
    const value = rand6();
    setDice(value);
    sound.diceLand();
    const r = move(me.pos, value, board);

    // Hasil lemparan & kartu ditentukan SEBELUM animasi, lalu langsung disimpan,
    // sehingga refresh di tengah animasi tidak bisa dipakai untuk mengulang lemparan.
    const won = r.final === 100;
    const after = players.map((p, i) => (i === turn ? { ...p, pos: r.final } : p));
    const collided = !won && collision(after);
    const cards = cardsForLanding(r, { collided, won }, ctx()).map(withId);
    const keep = value === 6 && !won;
    saveGame(snapshot({
      players: after, dice: value, queue: cards, bonus: keep,
      turn: !cards.length && !keep ? 1 - turn : turn,
    }));

    for (const [i, p] of r.path.entries()) {
      setPos(turn, p);
      sound.hop(i);
      await wait(230);
    }
    if (r.event === 'snake') {
      sound.slide(1200);
      await slideDown(r.landed, r.final, turn);
    } else if (r.event === 'ladder') {
      sound.climb(900);
      setClimbing(true);
      setPos(turn, r.final);
      await wait(900);
      setClimbing(false);
    }
    sound.setZone(r.final <= 33 ? 1 : r.final <= 66 ? 2 : 3);
    if (collided) sound.collision();

    if (!cards.length) {
      endTurn(value === 6);
    } else {
      setQueue(cards);
      sound.card(cards[0].kind);
      setBonus(keep);
    }
    setBusy(false);
  }

  // Pilih Jujur atau Berani: Berani tetap di langkah yang diizinkan (tidak melompat)
  function choose(type) {
    const next = withId(chooseTruthDare(type, card.allowed, ctx()));
    sound.card(type);
    setQueue((q) => [next, ...q.slice(1)]);
  }

  function setHotResult(id, res) {
    setQueue((q) => q.map((c) => (c.id === id ? { ...c, text: res?.text, textEn: res?.textEn, sec: res?.sec } : c)));
  }

  // mode: 'done' | 'evade' (kabur, lepas 1 pakaian) | 'skip' (lewati tanpa hukuman, langkah VI–X)
  function closeCard(mode) {
    const c = queue[0], rest = queue.slice(1);
    let ps = players;
    if (mode === 'evade') ps = stripFrom(ps, turn, 1);
    else if (mode === 'done' && c.kind === 'together') ps = ps.map((p) => ({ ...p, clothes: Math.max(0, p.clothes - (c.strip || 0)) }));
    else if (mode === 'done' && c.strip) ps = stripFrom(ps, turn, c.strip);
    if (mode === 'evade' || (mode === 'done' && (c.strip || c.kind === 'together'))) sound.strip();
    setPlayers(ps);
    setQueue(rest);
    setPeak((pk) => nextPeak(pk, c, mode, limits));
    if (mode === 'evade') setBonus(false);
    if (rest.length === 0) endTurn(bonus && mode !== 'evade');
  }

  function restart(code = board.code) {
    const b = generateBoard(code);
    setBoard(b);
    setDares(dealBoard(b.dares, level, limits));
    setPlayers(fresh());
    setTurn(0);
    setQueue([]);
    setBonus(false);
    setPaused(false);
    setPeak(0);
    used.current = new Set();
  }

  function lowerLevel() {
    const nl = Math.max(0, level - 1);
    setLevel(nl);
    setPeak((pk) => Math.min(pk, MAX_STEP[nl]));
    setDares(dealBoard(board.dares, nl, limits));
    setPaused(false);
  }

  const icon = card ? CARD_ICON[card.kind] : null;
  const title = card && card.kind !== 'win' ? t('cardTitle')[card.kind] : null;
  const steps = t('steps');
  const isChooser = card?.kind === 'truthdare';
  const isWin = card?.kind === 'win';
  const isHot = card?.kind === 'hotdice';
  const locked = card && card.sec && card.text && timerDone !== card.id;
  const cardStep = card?.step ?? allowedStep(me.pos, level, peak);
  // Langkah VI–X (petting ke atas) selalu boleh dilewati tanpa hukuman
  const canEvade = card && EVADABLE.includes(card.kind) && !isChooser && cardStep < 6;
  const canSkip = card && EVADABLE.includes(card.kind) && !isChooser && cardStep >= 6;
  const sub = card ? t(`sub.${card.kind}`, { me: me.name, partner: partner.name }) : '';

  return (
    <main className="game">
      <Board board={board} players={players} turn={turn} dares={dares} override={override} climbing={climbing} lang={lang} t={t} />
      <aside className="panel glass">
        <div className="panel-head">
          <span className="zone-badge">{stepLabel(allowedStep(me.pos, level, peak), steps)}</span>
          <button className="ghost icon-btn" onClick={() => setRulesOpen(true)} aria-label={t('header.rules')} title={t('header.rules')}>
            <Icon name="book" />
          </button>
        </div>
        {/* panel-main: bilah aksi (pemain, giliran, dadu) — menempel di bawah layar pada HP */}
        <div className="panel-main">
        <div className="players">
          {players.map((p, i) => (
            <div key={i} className={`pl ${i === turn ? 'active' : ''}`} style={{ '--c': p.color }}>
              <span className="pl-symbol">{p.symbol}</span>
              <b>{p.name}</b>
              <small>{t('game.square', { n: p.pos })} · <Icon name="hanger" /> {p.clothes}</small>
            </div>
          ))}
        </div>
        <p className="turn-msg">{bonus && !card && `${t('game.bonus')} `}<b>{t('game.turn', { name: me.name })}</b></p>
        <Dice3D value={dice} turns={spins} onClick={roll} disabled={busy || !!card || paused} label={t('game.rollAria')} />
        <p className="muted hint">{t('game.tap')}</p>
        </div>
        <p className="code-line">
          {t('levelNames')[level]} · {t('game.reached')} <b>{peak ? steps[peak - 1] : t('start')}</b> · {t('game.board')} <b>{board.code}</b>
        </p>
        <button className="danger" onClick={() => { sound.pause(); setPaused(true); }}>
          <Icon name="pause" /> {t('game.pause', { w: setup.safeWord })}
        </button>
        <div className="row">
          <button className="ghost small" onClick={() => restart()}>{t('game.restart')}</button>
          <button className="ghost small" onClick={onExit}>{t('game.changePlayers')}</button>
        </div>
      </aside>

      {card && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="card-title">
          <div key={card.id} className={`card card-${card.kind} ${cardStep >= 8 ? 'liar' : ''}`}>
            {isWin && (
              <div className="petals" aria-hidden="true">
                {Array.from({ length: 18 }, (_, i) => (
                  <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.4}s` }}>
                    <Icon name="petal" />
                  </span>
                ))}
              </div>
            )}
            <span className="card-badge">{stepLabel(cardStep, steps)}</span>
            <div className="card-icon"><Icon name={icon} /></div>
            <h2 id="card-title">{isWin ? t('card.win', { name: me.name }) : title}</h2>
            <p className="muted">{sub}</p>

            {isChooser && <p className="card-text">{t('card.chooser')}</p>}
            {card.adjusted && <p className="care">{t('card.adjusted')}</p>}
            {isHot && <HotDice idx={hotDiceIndex(cardStep)} limits={limits} onResult={(res) => setHotResult(card.id, res)} />}
            {card.text && <p className="card-text">{fill(cardText(card, lang), me.name, partner.name)}</p>}
            {cardStep >= 6 && card.text && <p className="care">{t('card.care')}</p>}
            {card.sec && card.text && <Timer key={card.id} seconds={card.sec} onDone={() => setTimerDone(card.id)} />}

            <div className="row">
              {isChooser && (
                <>
                  <button onClick={() => choose('truth')}>{t('card.truth')}</button>
                  <button onClick={() => choose('dare')}>{t('card.dare')}</button>
                </>
              )}
              {isWin && (
                <>
                  <button onClick={() => restart()}>{t('card.again')}</button>
                  <button className="ghost" onClick={() => restart(makeSeed())}>{t('card.newBoard')}</button>
                  <button className="ghost" onClick={onExit}>{t('card.change')}</button>
                </>
              )}
              {!isChooser && !isWin && (!isHot || card.text) && (
                <button onClick={() => closeCard('done')} disabled={locked} autoFocus={!locked}>
                  {card.kind === 'ladder' ? t('card.thanks') : t('card.done')}
                </button>
              )}
              {canEvade && (
                me.clothes > 0
                  ? <button className="ghost" onClick={() => closeCard('evade')}>{t('card.evade')}</button>
                  : <button className="ghost" disabled>{t('card.mustDo')}</button>
              )}
              {canSkip && <button className="ghost" onClick={() => closeCard('skip')}>{t('card.skip')}</button>}
            </div>
          </div>
        </div>
      )}

      {paused && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="pause-title">
          <div className="card card-pause">
            <div className="card-icon"><Icon name="pause" /></div>
            <h2 id="pause-title">{t('pause.title')}</h2>
            <p className="muted">{t('pause.text')}</p>
            <div className="row">
              <button onClick={() => setPaused(false)}><Icon name="play" /> {t('pause.resume')}</button>
              <button className="ghost" onClick={lowerLevel} disabled={level === 0}><Icon name="down" /> {t('pause.lower')}</button>
              <button className="ghost" onClick={onExit}>{t('pause.end')}</button>
            </div>
          </div>
        </div>
      )}

      <RulesModal open={rulesOpen} onClose={closeRules} level={level} limits={limits} safeWord={setup.safeWord} />
    </main>
  );
}
