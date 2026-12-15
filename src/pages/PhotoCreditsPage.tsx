import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { PHOTO_CREDITS } from '../data/photoCredits';

export function PhotoCreditsPage() {
  return (
    <>
      <SeoHead path="/photo-credits" />
      <PageHero eyebrow="Thank you to the photographers" title="Photo Credits">
        <p>
          The vehicle pictures, the driver and the palace at sunset are computer-made for illustration. The photos listed here come from Wikimedia Commons. We cropped and resized them.
          Our edited versions are shared
          under the same licences.
        </p>
      </PageHero>
      <ul className="max-w-4xl mx-auto px-4 sm:px-6 pb-14 divide-y divide-slate-200">
        {PHOTO_CREDITS.map((photo) => (
          <li key={photo.source} className="py-3 text-sm text-slate-700">
            <a href={photo.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#6D28D9] underline break-words">
              {photo.file}
            </a>
            <br />
            By {photo.author},{' '}
            {photo.licenseUrl ? (
              <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">
                {photo.license}
              </a>
            ) : (
              photo.license
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
