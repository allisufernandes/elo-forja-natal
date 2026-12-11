import { CtaBand } from '../components/Blocks';
import { Reveals } from '../components/Reveal';
import { LinkStage } from '../sections/LinkStage';
import { Differentials, Fronts, Gallery, InstagramBand } from '../sections/HomeSections';
import { IsoMentoring } from '../sections/IsoMentoring';
import { Ring360 } from '../sections/Ring360';

export default function Home() {
  return (
    <Reveals as="main">
      <LinkStage />
      <Fronts />
      <IsoMentoring />
      <Differentials />
      <Gallery />
      <Ring360 />
      <InstagramBand />
      <CtaBand />
    </Reveals>
  );
}
