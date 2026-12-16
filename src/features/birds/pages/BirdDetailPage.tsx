import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import { Link, useParams } from "react-router";

import { birds } from "../data/birds";

import "./BirdDetailPage.css";

export function BirdDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const bird = birds.find((item) => item.slug === slug);

  if (!bird) {
    return (
      <main className="bird-detail">
        <div className="bird-detail__not-found">
          <h1>Bird not found</h1>
          <p>
            The species you're looking for doesn't exist in this collection.
          </p>
          <Link to="/">Return to catalogue</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bird-detail">
      <div className="bird-detail__container">
        <Link to="/" className="bird-detail__back">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to catalogue
        </Link>

        <section className="bird-detail__hero">
          <div className="bird-detail__image">
            {bird.image ? (
              <img
                src={bird.image.src}
                alt={bird.image.alt}
                loading="eager"
                decoding="async"
              />
            ) : (
              <div
                className="bird-detail__image-placeholder"
                role="img"
                aria-label={`Photograph of ${bird.commonName} not available`}
              >
                <span>Bird Atlas</span>
              </div>
            )}
          </div>

          <div className="bird-detail__identity">
            <p className="bird-detail__eyebrow">SPECIES PROFILE</p>

            <h1>{bird.commonName}</h1>

            <p className="bird-detail__scientific">
              <em>{bird.scientificName}</em>
            </p>

            <p className="bird-detail__description">{bird.description}</p>
          </div>
        </section>

        <section
          className="bird-detail__information"
          aria-label="Species information"
        >
          <article className="bird-detail__panel">
            <h2>Classification</h2>

            <dl>
              <div>
                <dt>Order</dt>
                <dd>{bird.order}</dd>
              </div>

              <div>
                <dt>Family</dt>
                <dd>{bird.family}</dd>
              </div>
            </dl>
          </article>

          <article className="bird-detail__panel">
            <h2>
              <MapPin size={19} aria-hidden="true" />
              Habitat
            </h2>

            <div className="bird-detail__tags">
              {bird.habitats.map((habitat) => (
                <span key={habitat}>{habitat.replaceAll("-", " ")}</span>
              ))}
            </div>
          </article>

          <article className="bird-detail__panel">
            <h2>Native range</h2>

            <ul>
              {bird.nativeRange.map((range) => (
                <li key={range}>{range}</li>
              ))}
            </ul>
          </article>

          <article className="bird-detail__panel">
            <h2>
              <ShieldCheck size={19} aria-hidden="true" />
              Conservation
            </h2>

            {bird.conservationStatus ? (
              <>
                <p>Status: {bird.conservationStatus.category}</p>

                <p>Assessed: {bird.conservationStatus.assessedYear}</p>

                <p>
                  <a
                    href={bird.conservationStatus.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View conservation assessment
                  </a>
                </p>
              </>
            ) : (
              <p>No conservation assessment available in this collection.</p>
            )}
          </article>
        </section>

        <section className="bird-detail__references">
          <h2>References and sources</h2>

          {bird.references.length > 0 ? (
            <ul>
              {bird.references.map((reference) => (
                <li key={reference.url}>
                  <a
                    href={reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {reference.title} — {reference.publisher}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>References have not yet been added.</p>
          )}
        </section>
      </div>
    </main>
  );
}
