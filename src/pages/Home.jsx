import Hero from '../components/Hero';
import { FeaturedProjects, SkillsPreview, GalleryPreview, Timeline } from '../components/FeaturedSections';

export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProjects />
      <SkillsPreview />
      <GalleryPreview />
      <Timeline />
    </div>
  );
}
