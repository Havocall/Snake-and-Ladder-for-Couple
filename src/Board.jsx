import { cellCenter, snakeCurve, bezierPoint } from './game.js';
import Icon from './Icon.jsx';
import { cardLabel } from './cards.js';

// Palet ular "perhiasan": [warna leher, warna ekor]
const SNAKE_PALETTE = [['#8a1538', '#5a0f2c'], ['#e8a598', '#1a0a12'], ['#f3d9b1', '#0f3d34']];
const CELLS = [];
for (let r = 9; r >= 0; r--) for (let c = 0; c < 10; c++) CELLS.push(r * 10 + (r % 2 === 0 ? c + 1 : 10 - c));

const add = (a, b, k = 1) => ({ x: a.x + b.x * k, y: a.y + b.y * k });
const f = (n) => n.toFixed(2);

// Turunan kubik bezier untuk arah badan ular
function tangent(c, s) {
  const u = 1 - s;
  const d = (i) => 3 * u * u * (c[1][i] - c[0][i]) + 6 * u * s * (c[2][i] - c[1][i]) + 3 * s * s * (c[3][i] - c[2][i]);
  const x = d('x'), y = d('y'), len = Math.hypot(x, y) || 1;
  return { x: x / len, y: y / len };
}

// Tangga pita satin: dua rel melengkung + untaian mutiara
function Ladder({ from, to }) {
  const a = cellCenter(from), b = cellCenter(to);
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
  const n = { x: -dy / len, y: dx / len };
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const rail = (side) => {
    const p0 = add(a, n, 1.7 * side), p2 = add(b, n, 1.7 * side), c = add(mid, n, 1.7 * side + side);
    return { p0, c, p2, d: `M${f(p0.x)},${f(p0.y)} Q${f(c.x)},${f(c.y)} ${f(p2.x)},${f(p2.y)}` };
  };
  const qPoint = (r, t) => ({
    x: (1 - t) ** 2 * r.p0.x + 2 * (1 - t) * t * r.c.x + t * t * r.p2.x,
    y: (1 - t) ** 2 * r.p0.y + 2 * (1 - t) * t * r.c.y + t * t * r.p2.y,
  });
  const L = rail(1), R = rail(-1);
  const rungs = Math.max(2, Math.floor(len / 4));
  return (
    <g id={`ladder-${from}`} className="ladder" filter="url(#soft)">
      <path d={L.d} className="rail" />
      <path d={R.d} className="rail" />
      {Array.from({ length: rungs - 1 }, (_, k) => {
        const t = (k + 1) / rungs, l = qPoint(L, t), r = qPoint(R, t);
        return [0.25, 0.5, 0.75].map((m) => (
          <circle key={`${k}-${m}`} cx={f(l.x + (r.x - l.x) * m)} cy={f(l.y + (r.y - l.y) * m)} r="0.38" className="pearl" />
        ));
      })}
    </g>
  );
}

// Ular perhiasan: badan terisi yang meruncing ke ekor, kepala almond, lidah bercabang
function Snake({ from, to, palette, delay }) {
  const c = snakeCurve(from, to);
  const N = 28;
  const left = [], right = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N, p = bezierPoint(c, s), t = tangent(c, s), nrm = { x: -t.y, y: t.x };
    const w = 1.1 * (1 - s) + 0.15 * s; // setengah lebar: 1.1 di leher → 0.15 di ekor
    left.push(add(p, nrm, w));
    right.push(add(p, nrm, -w));
  }
  const body = `M${left.map((p) => `${f(p.x)},${f(p.y)}`).join(' L')} L${right.reverse().map((p) => `${f(p.x)},${f(p.y)}`).join(' L')} Z`;
  const center = `M${f(c[0].x)},${f(c[0].y)} C${f(c[1].x)},${f(c[1].y)} ${f(c[2].x)},${f(c[2].y)} ${f(c[3].x)},${f(c[3].y)}`;
  const h = c[0], dir = tangent(c, 0);
  const angle = (Math.atan2(dir.y, dir.x) * 180) / Math.PI + 180; // kepala menghadap keluar dari badan
  const gid = `sg-${from}`;
  return (
    <g id={`snake-${from}`} className="snake" filter="url(#soft)">
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={f(c[0].x)} y1={f(c[0].y)} x2={f(c[3].x)} y2={f(c[3].y)}>
          <stop offset="0" stopColor={palette[0]} />
          <stop offset="1" stopColor={palette[1]} />
        </linearGradient>
      </defs>
      <path d={body} fill={`url(#${gid})`} />
      <path d={body} fill="url(#scales)" />
      <path id={`snake-path-${from}`} d={center} className="sheen" style={{ animationDelay: `${delay}s` }} />
      <g transform={`translate(${f(h.x)},${f(h.y)}) rotate(${f(angle)})`}>
        <g className="tongue" style={{ animationDelay: `${delay * 1.7}s` }}>
          <path d="M1.9,0 L3.1,0 M3.1,0 L3.6,-0.35 M3.1,0 L3.6,0.35" />
        </g>
        <ellipse cx="0.5" cy="0" rx="1.7" ry="1.15" fill={palette[0]} />
        <path d="M0.9,-0.55 q0.45,-0.2 0.8,0" className="eye" />
        <path d="M0.9,0.55 q0.45,0.2 0.8,0" className="eye" />
        <circle cx="-0.3" cy="0" r="0.32" className="gem" />
      </g>
    </g>
  );
}

// board: hasil generateBoard. dares: map kotak -> kartu. override: {idx, x, y} saat pion meluncur.
export default function Board({ board, players, turn, dares, override, climbing, lang = 'id', t }) {
  return (
    <div className="board" role="img" aria-label={t('board.aria', { code: board.code })}>
      {CELLS.map((n, i) => {
        const d = dares[n];
        let mark = null;
        if (n === 100) mark = <span className="mark"><Icon name="crown" /></span>;
        else if (d) mark = <span className="tag">{cardLabel(d, lang) ?? t('board.dare')}</span>;
        else if (board.truthDare.includes(n)) mark = <span className="mark"><Icon name="question" /></span>;
        else if (board.hotDice.includes(n)) mark = <span className="mark dice-mark"><Icon name="dice" /></span>;
        return (
          <div key={n} className={`cell t${Math.ceil(n / 20)} ${i % 2 ? 'alt' : ''} ${d ? 'dare' : ''}`}>
            <span className="num">{n}</span>
            {mark}
          </div>
        );
      })}
      <svg className="overlay-svg" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e8a598" />
            <stop offset=".5" stopColor="#f3d9b1" />
            <stop offset="1" stopColor="#c98478" />
          </linearGradient>
          <radialGradient id="pearl" cx=".35" cy=".35" r=".7">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e9dccb" />
          </radialGradient>
          <pattern id="scales" width="1.2" height="1.2" patternUnits="userSpaceOnUse">
            <path d="M0 .6 L.6 0 L1.2 .6 L.6 1.2Z" fill="none" stroke="#fff" strokeWidth=".08" opacity=".15" />
          </pattern>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy=".3" stdDeviation=".4" floodColor="#000" floodOpacity=".35" />
          </filter>
        </defs>
        {Object.entries(board.ladders).map(([fr, t]) => <Ladder key={fr} from={+fr} to={t} />)}
        {Object.entries(board.snakes).map(([fr, t], i) => (
          <Snake key={fr} from={+fr} to={t} palette={SNAKE_PALETTE[i % SNAKE_PALETTE.length]} delay={(i * 1.3) % 6} />
        ))}
      </svg>
      {players.map((p, i) => {
        const moving = override && override.idx === i;
        const { x, y } = moving ? override : cellCenter(p.pos);
        return (
          <div
            key={i}
            className={`token ${i === turn ? 'active' : ''} ${moving ? 'sliding' : ''} ${climbing && i === turn ? 'climbing' : ''}`}
            style={{ left: moving ? `${x}%` : `calc(${x}% ${i ? '+' : '-'} 0.9cqi)`, top: `${y}%`, '--c': p.color }}
            aria-label={t('board.token', { name: p.name, n: p.pos })}
          >
            <span className="symbol">{p.symbol}</span>
          </div>
        );
      })}
    </div>
  );
}
