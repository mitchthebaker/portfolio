import SectionHeader from '../components/SectionHeader.tsx';
import { sectionIndex } from '../lib/sections.ts';
import Viewfinder from '../components/Viewfinder.tsx';
import { camera, photos, photosUrl } from '../content.ts';

export default function Photos() {
  return (
    <section className="section photos" id="photos" tabIndex={-1} aria-labelledby="photos-title">
      <SectionHeader id="photos-title" index={sectionIndex('photos')} title="Photos" aside="Off the clock" />
      <div className="photos__body">
        <div className="photos__intro reveal">
          <p>A few frames from behind the camera, when I'm away from the keyboard.</p>
          <p className="label">
            Shot on a {camera}. Exposure settings come straight from each file.
          </p>
          {photosUrl && (
            <a className="label photos__more" href={photosUrl}>
              See all photos →
            </a>
          )}
        </div>
        <Viewfinder className="photos__viewfinder reveal" photos={photos} />
      </div>
    </section>
  );
}
