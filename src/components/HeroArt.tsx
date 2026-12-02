import HeroBadges from './HeroBadges'
import OrbitalRing from './OrbitalRing'
import PortraitFrame from './PortraitFrame'

function HeroArt() {
  return (
    <div className="hero-art pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-50 md:relative md:inset-auto md:z-auto md:opacity-100">
      <div className="hero-art-group relative flex items-center justify-center">
        <div
          data-hero-ring
          className="hero-ring absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0"
        >
          <OrbitalRing />
        </div>

        <HeroBadges />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,179,71,0.16),rgba(181,106,245,0.1)_38%,transparent_66%)] blur-2xl"
        />

        <div className="hero-portrait relative z-30">
          <PortraitFrame />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,16,0.88),rgba(9,9,16,0.72)_40%,rgba(9,9,16,0.44)_62%,rgba(9,9,16,0.2)_82%,rgba(9,9,16,0.5))] md:hidden"
      />
    </div>
  )
}

export default HeroArt
