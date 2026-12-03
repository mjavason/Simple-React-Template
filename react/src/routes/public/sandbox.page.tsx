import { SkeletonLoader } from '@/components/loaders';
import PageContainer from '@/components/page-container';

function SandBoxPage() {
  return (
    <PageContainer>
      {/* <AnimatedBorder />
      <DrawingBorder /> */}
      {/* <TravelingBorder /> */}
      {/* <ParallaxSection /> */}
      {/* <LayeredParallax /> */}
      {/* <MultiParallaxSections /> */}
      {/* <AnimatedText text={'Hello world'} /> */}
      {/* <HandwritingReveal /> */}
      {/* <AnimatedSignature /> */}
      {/* <Handwriting /> */}

      <SkeletonLoader className="h-32 w-32" />
    </PageContainer>
  );
}

export default SandBoxPage;
