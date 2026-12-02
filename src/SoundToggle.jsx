import { useState } from 'react';
import * as sound from './sound.js';
import Icon from './Icon.jsx';
import { useLang } from './i18n.js';

export default function SoundToggle() {
  const { t } = useLang();
  const [s, setS] = useState(sound.getSettings);
  const update = (patch) => {
    sound.setSettings(patch);
    setS(sound.getSettings());
  };

  const muteLabel = s.muted ? t('sound.unmute') : t('sound.mute');
  return (
    <div className="sound">
      <button
        className="ghost icon-btn"
        onClick={() => update({ muted: !s.muted })}
        aria-label={muteLabel}
        title={muteLabel}
        aria-pressed={s.muted}
      >
        <Icon name={s.muted ? 'mute' : 'speaker'} />
      </button>
      <button
        className={`ghost icon-btn ${s.music ? 'on' : ''}`}
        onClick={() => update({ music: !s.music })}
        aria-label={t('sound.music')}
        title={t('sound.music')}
        aria-pressed={s.music}
      >
        <Icon name="music" />
      </button>
      <input
        className="vol"
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={s.volume}
        onChange={(e) => update({ volume: +e.target.value })}
        aria-label={t('sound.volume')}
        title={t('sound.volume')}
      />
    </div>
  );
}
