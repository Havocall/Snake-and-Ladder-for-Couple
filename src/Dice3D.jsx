// Dadu 3D CSS. Setiap perubahan `value` memutar kubus ke sisi yang sesuai dengan transisi halus.
const FACE_ROT = { 1: [0, 0], 2: [-90, 0], 3: [0, -90], 4: [0, 90], 5: [90, 0], 6: [0, 180] };
const PIPS = {
  1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8],
};

function Face({ value, className }) {
  return (
    <div className={`die-face ${className}`}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={`pip ${PIPS[value].includes(i) ? 'on' : ''}`} />
      ))}
    </div>
  );
}

// turns: penambah putaran penuh supaya kubus selalu berputar ke depan
export default function Dice3D({ value, turns = 0, onClick, disabled, label }) {
  const [rx, ry] = FACE_ROT[value];
  const style = { transform: `rotateX(${rx + turns * 360}deg) rotateY(${ry + turns * 360}deg)` };
  return (
    <button className="dice3d" onClick={onClick} disabled={disabled} aria-label={label}>
      <div className="cube" style={style}>
        <Face value={1} className="f-front" />
        <Face value={6} className="f-back" />
        <Face value={3} className="f-right" />
        <Face value={4} className="f-left" />
        <Face value={2} className="f-top" />
        <Face value={5} className="f-bottom" />
      </div>
    </button>
  );
}
