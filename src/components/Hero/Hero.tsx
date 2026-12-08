import { profile } from "../../data/profile";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero" id="home">
      <p className="hero__greeting">{profile.greeting}</p>
      <h1 className="hero__name">{profile.name}</h1>
      <p className="hero__title">{profile.title}</p>
      <p className="hero__bio">{profile.blurb}</p>
      <div className="hero__links">
        <a className="hero__link hero__link--secondary" href="#projects">
          {profile.projectsLinkText}
        </a>
        <a className="hero__link hero__link--primary" href="#contact">
          {profile.contactLinkText}
        </a>
      </div>
    </section>
  );
}
