import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { ROMAN, MAX_STEP } from './game.js';
import { useLang } from './i18n.js';

// Aktivitas inti tiap langkah (untuk menandai yang dilewati karena batasan)
const STEP_TAG = { 4: 'buka-pakaian', 6: 'petting', 7: 'petting', 8: 'oral', 9: 'penetrasi', 10: 'penetrasi' };
const SQUARE_ICONS = ['fire', 'ladder', 'snake', 'question', 'dice', 'together'];

export default function RulesModal({ open, onClose, level = null, limits = null, safeWord = null }) {
  const { t } = useLang();
  const [tab, setTab] = useState(0);
  const boxRef = useRef(null);
  const openerRef = useRef(null);

  // Fokus masuk ke modal, Esc menutup, Tab berputar di dalam modal, fokus kembali saat ditutup
  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement;
    const box = boxRef.current;
    box?.querySelector('button')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !box) return;
      const f = [...box.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])')];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault();
        f.at(-1).focus();
      } else if (!e.shiftKey && document.activeElement === f.at(-1)) {
        e.preventDefault();
        f[0].focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      openerRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;
  const max = level === null ? 10 : MAX_STEP[level];
  const names = t('steps'), descs = t('stepDescs'), labels = t('limitLabels');

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="rules glass" role="dialog" aria-modal="true" aria-labelledby="rules-title" ref={boxRef}>
        <div className="rules-head">
          <h2 id="rules-title">{t('rules.title')}</h2>
          <button className="ghost icon-btn" onClick={onClose} aria-label={t('rules.close')} title={t('rules.close')}><Icon name="close" /></button>
        </div>
        <div className="rules-tabs" role="tablist">
          {t('rules.sections').map((s, i) => (
            <button key={s} role="tab" aria-selected={tab === i} className={`tab ${tab === i ? 'on' : ''}`} onClick={() => setTab(i)}>{s}</button>
          ))}
        </div>
        <div className="rules-body" role="tabpanel">
          {tab === 0 && <ul>{t('rules.howto').map((x) => <li key={x}>{x}</li>)}</ul>}
          {tab === 1 && (
            <ul className="rules-icons">
              {t('rules.squares').map(([title, desc], i) => (
                <li key={title}><Icon name={SQUARE_ICONS[i]} /> <span><b>{title}</b> — {desc}</span></li>
              ))}
            </ul>
          )}
          {tab === 2 && (
            <>
              <p className="muted">{t('rules.stepsNote')}</p>
              <ol className="steps-list">
                {names.map((name, i) => {
                  const s = i + 1;
                  const off = s > max;
                  const skipped = !off && limits && STEP_TAG[s] && !limits.includes(STEP_TAG[s]);
                  return (
                    <li key={name} className={off || skipped ? 'dim' : ''}>
                      <span className="roman">{ROMAN[i]}</span>
                      <span><b>{name}</b> — {descs[i]}
                        {off && <em> {t('rules.off')}</em>}
                        {skipped && <em> {t('rules.skipped', { x: labels[STEP_TAG[s]] })}</em>}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </>
          )}
          {tab === 3 && <ul>{t('rules.evade').map((x) => <li key={x}>{x}</li>)}</ul>}
          {tab === 4 && (
            <ul>
              {safeWord && <li>{t('rules.safeWord', { w: safeWord })}</li>}
              <li>{t('rules.pause')}</li>
              <li>{t('rules.timer')}</li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
