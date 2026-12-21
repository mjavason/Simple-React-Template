import { useFirebaseAuth, useLogin } from '@/api/auth/auth.api';
import { UserTypeEnum } from '@/api/common/types/my-profile.type';
import GoogleSvg from '@/assets/google-logo';
import { firebaseAuth } from '@/common/config/firebase.config';
import { RoutesConst } from '@/common/constants/routes.constant';
import { AppLink } from '@/components/app-link';
import Divider from '@/components/custom-ui/divider';
import { PasswordInput } from '@/components/custom-ui/password-input';
import PageContainerNoNav from '@/components/page-container-no-nav';
import { ButtonShad } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  getIdToken,
  setPersistence,
  signInWithPopup,
} from 'firebase/auth';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [password, setPassword] = useState('');
  // const [googleError, setGoogleError] = useState('');

  const { mutate: login, isLoading: isLoggingIn } = useLogin();
  const { mutate: firebaseLogin, isLoading: isFirebaseLoggingIn } =
    useFirebaseAuth();

  const handleGoogleSignIn = async () => {
    try {
      setIsGoogleLoading(true);
      // setGoogleError('');

      await setPersistence(firebaseAuth, browserLocalPersistence);

      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({
        prompt: 'select_account',
      });

      const result = await signInWithPopup(firebaseAuth, provider);

      if (!result.user) {
        throw new Error('Google authentication returned no user.');
      }

      const idToken = await getIdToken(result.user);

      firebaseLogin({
        body: {
          token: idToken,
          userType: UserTypeEnum.USER,
        },
      });
    } catch (error: unknown) {
      const firebaseError = error as {
        code?: string;
        message?: string;
      };

      if (firebaseError.code === 'firebaseAuth/popup-closed-by-user') {
        return;
      }

      // setGoogleError(firebaseError.message || 'Google authentication failed.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) return;

    login({
      body: {
        email: email.trim(),
        password,
        userType: UserTypeEnum.USER,
      },
    });
  };

  return (
    <PageContainerNoNav>
      <div className="flex">
        <div className="bg-text-base hidden min-h-[720px] w-[40%] md:flex" />

        <div className="flex min-h-screen grow flex-col justify-center px-4 text-center sm:px-8">
          <h2 className="text-text-base text-[40px]">Welcome Back!</h2>
          <form onSubmit={handleSubmit}>
            <div className="mt-8 flex flex-col gap-4">
              <Input
                id="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <PasswordInput value={password} onChange={setPassword} />

              <div className="text-text-base w-full text-right hover:underline">
                <AppLink to={RoutesConst.FORGOT_PASSWORD}>
                  <span>Forgot Password</span>
                </AppLink>
              </div>
            </div>

            <ButtonShad
              type="submit"
              disabled={isLoggingIn}
              className="mt-12 w-full py-6"
            >
              {isLoggingIn ? (
                <>
                  <Spinner
                    strokeWidth={3}
                    className="text-background-base mr-2"
                  />
                </>
              ) : (
                'Login'
              )}
            </ButtonShad>
          </form>
          <Divider className="bg-secondary-60 my-4" text="or" />

          <ButtonShad
            type="button"
            className="w-full py-6 border border-secondary-30"
            variant="ghost"
            disabled={isGoogleLoading || isFirebaseLoggingIn}
            onClick={handleGoogleSignIn}
          >
            {isGoogleLoading || isFirebaseLoggingIn ? (
              <Spinner strokeWidth={3} className="mr-2" />
            ) : (
              <GoogleSvg />
            )}

            {isGoogleLoading || isFirebaseLoggingIn
              ? 'Signing in...'
              : 'Google'}
          </ButtonShad>

          <div className="mt-8 w-full text-center">
            <AppLink to={RoutesConst.REGISTER}>
              <span className="text-background-70">Don't have an account?</span>
              <span> </span>
              <span className="text-text-base stroke-1 hover:underline">
                Sign Up
              </span>
            </AppLink>
          </div>

          {/* {googleError && (
            <p className="text-destructive mt-3 text-sm" role="alert">
              {googleError}
            </p>
          )} */}
        </div>
      </div>
    </PageContainerNoNav>
  );
}
