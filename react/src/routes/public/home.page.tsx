import { SkeletonLoader } from '@/components/loaders';
import PageContainer from '@/components/page-container';
import { ButtonShad } from '@/components/ui/button';
import { toast } from 'react-hot-toast';

function HomePage() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-8">
        <div>Hello</div>

        <ButtonShad
          variant={'default'}
          onClick={() => {
            toast.success('Hello world');
          }}
          className={'max-w-50'}
        >
          Show Toast
        </ButtonShad>

        <div className="flex items-center gap-4">
          <SkeletonLoader className={'h-25 w-25 rounded-full'} />
          <SkeletonLoader className="h-25 w-full" />
        </div>

        <div>
          <p className="sm:hidden">base</p>
          <p className="md:hidden">sm</p>
          <p className="lg:hidden">md</p>
          <p className="xl:hidden">lg</p>
          <p className="2xl:hidden">xl</p>
        </div>
      </div>
    </PageContainer>
  );
}

export default HomePage;
