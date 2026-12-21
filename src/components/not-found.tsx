const NotFound = () => {
  return (
    <div className="bg-background-base flex min-h-screen w-screen items-center justify-center font-medium">
      <div className="flex max-w-115 flex-col items-center gap-1">
        <h1 className="text-primary-base text-6xl leading-tight font-bold">
          404
        </h1>
        <p className="text-text-base mb-6 text-center text-xl font-medium">
          It looks like we couldn't find the the page you were looking for...
        </p>

        <div className="text-text-base text-lg! font-semibold!">
          Return to previous page
        </div>
        <a
          href="/"
          className="text-primary-base text-lg font-semibold hover:underline"
        >
          Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
