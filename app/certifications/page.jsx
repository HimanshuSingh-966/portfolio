import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { FiCheckCircle, FiDownload, FiExternalLink } from "react-icons/fi";

import profile from "@/data/profile.json";
import { SITE_URL } from "@/lib/siteConfig";
import { pad2 } from "@/lib/format";
import { issuerIcon } from "@/lib/issuerIcons";
import styles from "@/styles/certifications/certifications.module.css";

const CERTS = profile.certifications;
const RESUMES = profile.resumes ?? [];
const ISSUERS = [...new Set(CERTS.map((cert) => cert.issuer))];

// The route is listed in sitemap.js, so it needs its own title instead of
// inheriting the homepage's.
export const metadata = {
  title: "Certifications",
  description: `Professional certifications held by ${
    profile.name.full
  } — ${ISSUERS.join(", ")}.`,
  alternates: {
    canonical: `${SITE_URL}/certifications`,
  },
};

export default function CertificationsPage() {
  // Third tile mirrors the projects page, which also reads a headline figure
  // straight out of profile.stats rather than hardcoding one.
  const extraStat = profile.stats[2];

  return (
    <main className={styles.page}>
      <div className={styles.backdrop} aria-hidden />

      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          <FaArrowLeft aria-hidden />
          <span>{profile.name.full}</span>
        </Link>

        <nav className={styles.headerNav}>
          <Link href="/projects" className={styles.headerLink}>
            Projects
          </Link>
          <a href={`mailto:${profile.email}`} className={styles.headerLink}>
            Email me
          </a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Credentials</p>
          <h1>Certifications</h1>
          <p className={styles.lede}>
            Certifications across analytics engineering, generative AI, and
            machine learning — the formal credentials behind the work.
          </p>

          {RESUMES.length > 0 && (
            <div className={styles.resumeRow}>
              <span className={styles.resumeLabel}>Download Resume</span>
              <div className={styles.resumeBtns}>
                {RESUMES.map((cv) => (
                  <a
                    key={cv.label}
                    href={cv.file}
                    download
                    className={styles.resumeBtn}
                  >
                    <FiDownload aria-hidden />
                    <span>{cv.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={styles.metrics} aria-label="Certification metrics">
          <div className={styles.metric}>
            <strong>{pad2(CERTS.length)}</strong>
            <span>Certifications</span>
          </div>
          <div className={styles.metric}>
            <strong>{pad2(ISSUERS.length)}</strong>
            <span>Issuing Bodies</span>
          </div>
          {extraStat && (
            <div className={styles.metric}>
              <strong>{extraStat.value}</strong>
              <span>{extraStat.label}</span>
            </div>
          )}
        </div>
      </section>

      <section className={styles.grid} aria-label="All certifications">
        {CERTS.map((cert, index) => {
          const Icon = issuerIcon(cert.issuer);

          return (
            <article key={cert.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.issuerMark} aria-hidden>
                  <Icon />
                </span>
                <span className={styles.cardNumber}>{pad2(index + 1)}</span>
              </div>

              <p className={styles.issuer}>{cert.issuer}</p>
              <h2 className={styles.cardTitle}>{cert.name}</h2>

              <dl className={styles.meta}>
                {cert.date && (
                  <div className={styles.metaRow}>
                    <dt>Issued</dt>
                    <dd>{cert.date}</dd>
                  </div>
                )}
                {cert.credentialId && (
                  <div className={styles.metaRow}>
                    <dt>Credential ID</dt>
                    <dd className={styles.credentialId}>{cert.credentialId}</dd>
                  </div>
                )}
              </dl>

              {/* Only certifications with a public credential URL get a Verify
                  button; the rest show a neutral note instead of a dead link. */}
              {cert.verifyUrl ? (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.verifyBtn}
                >
                  <span>Verify</span>
                  <FiExternalLink aria-hidden />
                </a>
              ) : (
                <span className={styles.heldNote}>
                  <FiCheckCircle aria-hidden />
                  Certificate on file
                </span>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}
