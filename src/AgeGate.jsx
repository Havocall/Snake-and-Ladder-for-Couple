import { useState } from 'react';
import Icon from './Icon.jsx';
import LangSwitch from './LangSwitch.jsx';
import { useLang } from './i18n.js';

export default function AgeGate({ onEnter }) {
  const { t } = useLang();
  const [agree, setAgree] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (agree) onEnter();
  }

  return (
    <div className="center">
      <form className="glass box" onSubmit={submit}>
        <LangSwitch />
        <div className="logo"><Icon name="logo" size="3.2rem" /></div>
        <h1>{t('appTitle')}</h1>
        <p className="muted">{t('age.subtitle')}</p>
        <label className="check">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          {t('age.confirm')}
        </label>
        <button disabled={!agree}>{t('age.enter')}</button>
        {/* shortcut: gerbang ini hanya konfirmasi usia, bukan pengaman; siapa pun yang punya URL bisa masuk */}
      </form>
    </div>
  );
}
