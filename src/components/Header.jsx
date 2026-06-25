import lemonMark from '../assets/little-lemon-mark.svg';

export default function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#booking-form">
        Skip to reservation form
      </a>
      <div className="header-inner">
        <a className="brand" href="#main-content" aria-label="Little Lemon home">
          <img src={lemonMark} alt="" aria-hidden="true" />
          <span>Little Lemon</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#menu">Menu</a>
          <a href="#booking-form">Reservations</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
