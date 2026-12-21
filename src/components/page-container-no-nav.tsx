function PageContainerNoNav({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      id="page-container"
      className={`bg-background-10 min-h-full max-w-screen ${className}`}
    >
      <div>{children}</div>
    </div>
  );
}

export default PageContainerNoNav;
