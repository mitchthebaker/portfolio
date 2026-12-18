import SectionHeader from '../components/SectionHeader.tsx';
import { sectionIndex } from '../lib/sections.ts';
import { camera, photos, photosUrl } from '../content.ts';

export default function Photos() {
  return (
    <section className="section photos" id="photos" tabIndex={-1} aria-labelledby="photos-title">
      <SectionHeader
        id="photos-title"
        index={sectionIndex('photos')}
        title="Photos"
        icon="camera"
        aside="Off the clock"
      />
      <p className="photos__intro reveal">
        A few shots from behind the camera, when I'm away from the keyboard. Taken on a {camera}.
      </p>
      <ul className="shots">
        {photos.map((photo) => (
          <li className="shot reveal" key={photo.src}>
            <figure>
              {/* The low-resolution copies show first; the photo sharpens through them as it scrolls in. */}
              <div className="shot__frame">
                {photo.pixel?.map((src, i) => (
                  <img className={`shot__px shot__px--${i + 1}`} src={src} alt="" key={src} />
                ))}
                <img
                  className="shot__img"
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span className="shot__place">{photo.place}</span>
                <span>
                  {photo.region}
                  {photo.date && ` · ${photo.date}`}
                </span>
                {photo.settings && <span className="muted">{photo.settings.join('  ')}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {photosUrl && (
        <a className="btn photos__more" href={photosUrl}>
          See all photos
        </a>
      )}
    </section>
  );
}
