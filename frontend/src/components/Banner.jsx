import bannerLogo from '../assets/banner-logo.webp';
import BannerGears from './BannerGears';

export default function Banner() {
  return (
    <div className="banner">
      <BannerGears />
      <img className="banner-logo" src={bannerLogo} alt="Praise Engineering Works" />
    </div>
  );
}
