import { profile } from "../../data/profile";
import "./Contacts.css";

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 className="contact__title" id="contact-title">
        Get in Touch
      </h2>
      <p className="contact__blurb">{profile.contactBlurb}</p>
      <ContactLinks />
    </section>
  );
}

export function ContactLinks() {
  return (
    <div className="contact__links">
      <ul className="contact__list">
        <li>
          <a className="contact__detail" href={`mailto:${profile.email}`}>
            <svg
              className="contact__detail_svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
            </svg>
            <span>{profile.email}</span>
          </a>
        </li>
        <li>
          <a
            className="contact__detail contact__detail_location"
            href={profile.locationUrl}
            target="_blank"
            rel="noreferrer"
          >
            <svg
              className="contact__detail_svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
              <circle cx="12" cy="10" r="2" />
            </svg>
            <span>{profile.locationText}</span>
          </a>
        </li>
        <li>
          <a
            className="contact__detail contact__detail_resume"
            href={profile.resume}
            download
          >
            <svg
              className="contact__detail_svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6" />
            </svg>
            <span>Download my resume (PDF)</span>
          </a>
        </li>
      </ul>
      <nav aria-label="Social links">
        <ul className="contact__social-list">
          <li>
            <a
              className="contact__social-link"
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.2 13.2 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18v4" />
              </svg>
            </a>
          </li>
          <li>
            <a
              className="contact__social-link"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 9v10M5 5v.01M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" />
              </svg>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
