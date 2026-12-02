import { useState } from 'react';
import { LEVELS, LIMITS_BY_LEVEL, DEFAULT_LIMITS } from './cards.js';
import { makeSeed, isValidCode } from './rng.js';
import { useLang } from './i18n.js';
import Icon from './Icon.jsx';

const COLORS = ['#e8a598', '#c2185b', '#f3d9b1', '#9d4edd', '#2a9d8f', '#e9c46a'];
const SYMBOLS = ['♥', '♦', '★', '✿', '☾', '✦'];

export default function Setup({ onStart }) {
  const { t } = useLang();
  const [step, setStep] = useState(0);
  const [players, setPlayers] = useState([
    { name: '', color: COLORS[1], symbol: SYMBOLS[0], clothes: 4 },
    { name: '', color: COLORS[4], symbol: SYMBOLS[2], clothes: 4 },
  ]);
  const [level, setLevel] = useState(0);
  const [limits, setLimits] = useState(DEFAULT_LIMITS);
  const [safeWord, setSafeWord] = useState('Pisang');
  const [agree, setAgree] = useState(false);
  const [boardCode, setBoardCode] = useState(makeSeed);
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  const edit = (i, patch) => setPlayers(players.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const toggleLimit = (tag) => setLimits(limits.includes(tag) ? limits.filter((x) => x !== tag) : [...limits, tag]);
  const shownLimits = LIMITS_BY_LEVEL[level].filter((x) => x !== 'ciuman');
  const playersOk = players.every((p) => p.name.trim());
  const ready = playersOk && safeWord.trim() && agree;
  const labels = t('limitLabels');

  function useCode() {
    if (!isValidCode(codeInput)) return setCodeError(t('setup.codeError'));
    setCodeError('');
    setBoardCode(codeInput.trim().toUpperCase());
  }

  function start(e) {
    e.preventDefault();
    if (!ready) return;
    onStart({
      players: players.map((p) => ({ name: p.name.trim(), color: p.color, symbol: p.symbol, clothes: p.clothes })),
      level,
      // ciuman selalu termasuk sebagai dasar
      limits: [...new Set(['ciuman', ...limits.filter((x) => LIMITS_BY_LEVEL[level].includes(x))])],
      safeWord: safeWord.trim(),
      boardCode,
    });
  }

  return (
    <div className="center">
      <form className="glass wizard" onSubmit={start}>
        <ol className="steps" aria-label={t('setup.stepsAria')}>
          {t('setup.steps').map((s, i) => (
            <li key={s} className={i === step ? 'on' : i < step ? 'done' : ''}>
              <span>{i + 1}</span>{s}
            </li>
          ))}
        </ol>

        {step === 0 && (
          <section className="stack">
            <h2>{t('setup.whoTitle')}</h2>
            <div className="two">
              {players.map((p, i) => (
                <div key={i} className="player-card" style={{ '--c': p.color }}>
                  <label>{t('setup.player', { n: i + 1 })}
                    <input placeholder={t('setup.name')} value={p.name} maxLength={14} onChange={(e) => edit(i, { name: e.target.value })} />
                  </label>
                  <div className="swatches" role="radiogroup" aria-label={t('setup.colorAria', { n: i + 1 })}>
                    {COLORS.map((c) => (
                      <button type="button" key={c} className={`sw ${p.color === c ? 'on' : ''}`} style={{ background: c }}
                        onClick={() => edit(i, { color: c })} aria-label={t('setup.color', { c })} aria-pressed={p.color === c} />
                    ))}
                  </div>
                  <div className="symbols">
                    {SYMBOLS.map((s) => (
                      <button type="button" key={s} className={p.symbol === s ? 'on' : ''} onClick={() => edit(i, { symbol: s })}
                        aria-label={t('setup.symbol', { s })} aria-pressed={p.symbol === s}>{s}</button>
                    ))}
                  </div>
                  <div className="stepper" aria-label={t('setup.clothesAria', { n: i + 1 })}>
                    <button type="button" className="ghost small" onClick={() => edit(i, { clothes: Math.max(1, p.clothes - 1) })} aria-label={t('setup.less')}>−</button>
                    <span><Icon name="hanger" /> {t('setup.clothes', { n: p.clothes })}</span>
                    <button type="button" className="ghost small" onClick={() => edit(i, { clothes: Math.min(8, p.clothes + 1) })} aria-label={t('setup.more')}>+</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {step === 1 && (
          <section className="stack">
            <h2>{t('setup.levelTitle')}</h2>
            <div className="levels">
              {LEVELS.map((l, i) => (
                <button type="button" key={l.id} className={`level ${level === i ? 'on' : ''}`} onClick={() => setLevel(i)} aria-pressed={level === i}>
                  <b>{t('levelNames')[i]}</b>
                  <span className="dots" aria-label={t('setup.intensity', { n: l.dots })}>
                    {[1, 2, 3, 4].map((d) => <i key={d} className={d <= l.dots ? 'on' : ''} />)}
                  </span>
                  <small>{t('levelDescs')[i]}</small>
                </button>
              ))}
            </div>
            {shownLimits.length > 0 ? (
              <fieldset className="limits">
                <legend>{t('setup.limitsLegend')}</legend>
                {shownLimits.map((tag) => (
                  <label key={tag} className="check">
                    <input type="checkbox" checked={limits.includes(tag)} onChange={() => toggleLimit(tag)} />
                    {labels[tag]}
                  </label>
                ))}
              </fieldset>
            ) : (
              <p className="muted">{t('setup.manisNote')}</p>
            )}
            {level === 3 && <p className="level-warn">{t('setup.liarWarn')}</p>}
          </section>
        )}

        {step === 2 && (
          <section className="stack">
            <h2>{t('setup.rulesTitle')}</h2>
            <label>{t('setup.safeWord')} <small className="muted">{t('setup.safeHint')}</small>
              <input value={safeWord} onChange={(e) => setSafeWord(e.target.value)} maxLength={30} />
            </label>
            <div className="code-box">
              <span className="muted">{t('setup.boardCode')}</span>
              <b className="code">{boardCode}</b>
              <button type="button" className="ghost small" onClick={() => setBoardCode(makeSeed())}><Icon name="refresh" /> {t('setup.shuffle')}</button>
            </div>
            <div className="code-input">
              <input placeholder={t('setup.codePlaceholder')} value={codeInput} maxLength={6} onChange={(e) => setCodeInput(e.target.value)} aria-label={t('setup.boardCode')} />
              <button type="button" className="ghost small" onClick={useCode}>{t('setup.use')}</button>
            </div>
            {codeError && <p className="error" role="alert">{codeError}</p>}
            <label className="check">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              {t('setup.agree')}
            </label>
          </section>
        )}

        <div className="wiz-nav">
          {step > 0 && <button type="button" className="ghost" onClick={() => setStep(step - 1)}>{t('setup.back')}</button>}
          {step < 2 && (
            <button type="button" onClick={() => setStep(step + 1)} disabled={step === 0 && !playersOk}>{t('setup.next')}</button>
          )}
          {step === 2 && <button disabled={!ready}>{t('setup.start')}</button>}
        </div>
      </form>
    </div>
  );
}
