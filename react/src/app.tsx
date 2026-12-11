import { QueryClientProvider } from 'react-query';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router-dom';
import './app.css';
import ErrorBoundary from './components/error-boundary';
import { getContext } from './integrations/tanstack-query/root-provider';
import { router } from './routes/app.router';

const queryClient = getContext();

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <div className="min-h-screen max-w-screen overflow-x-hidden">
            <Toaster
              position="top-center"
              toastOptions={{
                success: {
                  duration: 3000,
                },
                error: {
                  duration: 5000,
                },
              }}
            />
            <RouterProvider router={router} useTransitions />
          </div>
        </QueryClientProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
