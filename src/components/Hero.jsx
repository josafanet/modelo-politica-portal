import bannerImage from '../assets/images/banner-01.png';

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="site-shell hero__stage">
        <img
          alt="Banner principal da campanha Eduardo Martins 2210"
          className="hero__banner"
          src={bannerImage}
        />
      </div>
    </section>
  );
}
