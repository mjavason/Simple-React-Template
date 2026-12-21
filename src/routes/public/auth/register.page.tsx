import { useFirebaseAuth, useSignUp } from '@/api/auth/auth.api';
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

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  // const [googleError, setGoogleError] = useState('');

  const { mutate: signUp, isLoading: isSigningUp } = useSignUp();
  const { mutate: firebaseRegister, isLoading: isFirebaseSigningUp } =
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

      firebaseRegister({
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

    signUp({
      body: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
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
          <h2 className="text-text-base text-[40px]">Join Us!</h2>
          <form onSubmit={handleSubmit}>
            <div className="mt-8 flex flex-col gap-4">
              <Input
                id="firstName"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                autoComplete="lastName"
                required
              />
              <Input
                id="lastName"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                autoComplete="lastName"
                required
              />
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

              <div className="w-full text-right">
                <AppLink to={RoutesConst.LOGIN}>
                  <span className="text-background-70">
                    Already have an account?
                  </span>
                  <span> </span>
                  <span className="text-text-base stroke-1 hover:underline">
                    Login
                  </span>
                </AppLink>
              </div>
            </div>

            <ButtonShad
              type="submit"
              disabled={isSigningUp}
              className="mt-12 w-full py-6"
            >
              {isSigningUp ? (
                <>
                  <Spinner
                    strokeWidth={3}
                    className="text-background-base mr-2"
                  />
                </>
              ) : (
                'Sign Up'
              )}
            </ButtonShad>
          </form>
          <Divider className="bg-secondary-60 my-4" text="or" />

          <ButtonShad
            type="button"
            className="border-secondary-30 w-full border py-6"
            variant="ghost"
            disabled={isGoogleLoading || isFirebaseSigningUp}
            onClick={handleGoogleSignIn}
          >
            {isGoogleLoading || isFirebaseSigningUp ? (
              <Spinner strokeWidth={3} className="mr-2" />
            ) : (
              <GoogleSvg />
            )}

            {isGoogleLoading || isFirebaseSigningUp
              ? 'Signing Up...'
              : 'Google'}
          </ButtonShad>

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
