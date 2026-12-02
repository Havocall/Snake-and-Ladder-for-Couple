import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { timerPhase } from './timerPhase.js';
import * as sound from './sound.js';
import { useLang } from './i18n.js';

const LABEL = { santai: '', menipis: 'timer.soon', kritis: 'timer.almost', habis: '' };

// Hitung mundur berbasis Date.now() supaya tetap akurat kalau tab sempat tidak aktif.
// Tampilan & suara berubah per fase: santai → menipis → kritis → habis (lihat prompt 10).
export default function Timer({ seconds, onDone }) {
  const { t } = useLang();
  const tRef = useRef(t);
  tRef.current = t;
  const [phase, setPhase] = useState('idle'); // idle | run | pause | done
  const [left, setLeft] = useState(seconds);
  const [announce, setAnnounce] = useState('');
  const endRef = useRef(0);
  const remainRef = useRef(seconds);
  const doneRef = useRef(onDone);
  const lastTickRef = useRef(seconds); // detik terakhir yang sudah dibunyikan (tetap saat jeda)
  const halfRef = useRef(false);
  const stageRef = useRef('santai');
  doneRef.current = onDone;

  useEffect(() => {
    if (phase !== 'run') return;
    const tick = () => {
      const s = Math.max(0, Math.ceil((endRef.current - Date.now()) / 1000));
      setLeft(s);
      const stage = timerPhase(s, seconds);
      if (stage !== stageRef.current) {
        stageRef.current = stage;
        if (stage === 'menipis') setAnnounce(tRef.current('timer.left', { n: s }));
        if (stage === 'kritis') setAnnounce(tRef.current('timer.final', { n: s }));
      }
      // Satu bunyi per detik, hanya saat angka benar-benar turun
      if (s > 0 && s < lastTickRef.current) {
        lastTickRef.current = s;
        if (stage === 'menipis') sound.timerTickSoft();
        if (stage === 'kritis') {
          sound.timerTickUrgent(s);
          navigator.vibrate?.(40);
        }
        if (seconds >= 30 && !halfRef.current && s <= seconds / 2 && stage === 'santai') {
          halfRef.current = true;
          sound.timerHalf();
        }
      }
      if (s <= 0) {
        clearInterval(id);
        remainRef.current = 0;
        setPhase('done');
        setAnnounce(tRef.current('timer.over'));
        sound.timerEnd();
        doneRef.current?.();
      }
    };
    const id = setInterval(tick, 100);
    tick();
    return () => clearInterval(id);
  }, [phase, seconds]);

  // Musik latar mengecil selama timer berjalan
  useEffect(() => {
    if (phase !== 'run') return;
    sound.duckMusic(true);
    return () => sound.duckMusic(false);
  }, [phase]);

  const start = () => {
    endRef.current = Date.now() + remainRef.current * 1000;
    setPhase('run');
  };
  const pause = () => {
    remainRef.current = Math.max(0, (endRef.current - Date.now()) / 1000);
    setPhase('pause');
  };

  // HANYA UNTUK TESTING: tombol ini hilang di build produksi (import.meta.env.DEV = false)
  const skip = () => {
    remainRef.current = 0;
    setLeft(0);
    setPhase('done');
    doneRef.current?.();
  };
  const devSkip = import.meta.env.DEV && phase !== 'done' && (
    <button type="button" className="ghost small dev-skip" onClick={skip}>Skip (test)</button>
  );

  if (phase === 'idle')
    return (
      <div className="timer-idle">
        <button type="button" className="ghost small" onClick={start}>
          <Icon name="timer" /> {t('timer.start', { n: seconds })}
        </button>
        {devSkip}
      </div>
    );

  const stage = phase === 'done' ? 'habis' : timerPhase(left, seconds);
  const C = 2 * Math.PI * 54;
  const frac = seconds ? left / seconds : 0;

  return (
    <div className={`timer stage-${stage} ${phase === 'pause' ? 'paused' : ''}`}>
      <div className="timer-ring">
        <svg width="130" height="130" viewBox="0 0 130 130" aria-hidden="true">
          <circle cx="65" cy="65" r="54" fill="none" className="ring-bg" />
          <circle
            cx="65" cy="65" r="54" fill="none" className="ring-fg" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - frac)} transform="rotate(-90 65 65)"
          />
        </svg>
        <div className="timer-center">
          <Icon name="timer" />
          {/* key berganti tiap detik di fase kritis supaya animasi denyut mulai ulang tepat saat angka berganti */}
          <span key={stage === 'kritis' ? left : 'n'} className="num">{phase === 'done' ? t('timer.done') : left}</span>
        </div>
      </div>
      <span className="timer-label">{phase === 'pause' ? t('timer.paused') : phase === 'done' ? t('timer.over') : LABEL[stage] && t(LABEL[stage])}</span>
      <span className="sr-only" aria-live="polite">{announce}</span>
      {phase === 'run' && <button type="button" className="ghost small" onClick={pause}><Icon name="pause" /> {t('timer.pause')}</button>}
      {phase === 'pause' && <button type="button" className="ghost small" onClick={start}><Icon name="play" /> {t('timer.resume')}</button>}
      {devSkip}
    </div>
  );
}
