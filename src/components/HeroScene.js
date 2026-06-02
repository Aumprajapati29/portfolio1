import aumPhoto from '../assets/aum-speaking.jpg';

/**
 * Hero visual: just the portrait inside an animated glowing gradient frame
 * (flowing conic border, floating, pulsing halo) with a hover effect.
 */
export default function HeroScene() {
  return (
    <div className="heroPhoto">
      <span className="heroPhoto__glow" aria-hidden="true" />
      <span className="heroPhoto__ring" aria-hidden="true" />
      <div className="heroPhoto__frame">
        <img src={aumPhoto} alt="Aum Prajapati" />
      </div>
    </div>
  );
}
