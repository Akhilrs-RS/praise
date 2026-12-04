import bannerLogo from '../assets/banner-logo.webp';
import BannerGears from './BannerGears';

export default function Banner() {
  return (
    <div className="banner" style={{ '--ar': '2.282' }}>
      <BannerGears />
      <img className="banner-logo" src={bannerLogo} alt="Praise Engineering Works logo" />
      <div className="banner-tag">
        Engineering the <em>Strength</em> Behind Every <em>Structure</em>
      </div>
    </div>
  );
}
