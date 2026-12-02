import Navbar from './nav/navbar';

function PageContainer({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div id="page-container" className={`min-h-full max-w-screen bg-background-10 ${className}`}>
      <Navbar />
      <div>{children}</div>
    </div>
  );
}

export default PageContainer;
