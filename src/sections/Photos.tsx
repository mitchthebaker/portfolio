import Section from '../components/Section.tsx';
import ArrowIcon from '../components/ArrowIcon.tsx';
import { photos, photosUrl } from '../content.ts';

export default function Photos() {
  return (
    <Section id="photos" index="03" title="Photos">
      <div className="photos">
        {photos.map((photo) => (
          <figure className="photo reveal" key={photo.src}>
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      {photosUrl && (
        <a className="photos__more" href={photosUrl}>
          See more photos <ArrowIcon className="photos__more-arrow" />
        </a>
      )}
    </Section>
  );
}
