import { useForgotPassword } from '@/api/auth/auth.api';
import { UserTypeEnum } from '@/api/common/types/my-profile.type';
import PageContainerNoNav from '@/components/page-container-no-nav';
import { ButtonShad } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');

  const { mutate: forgotPassword, isLoading: isRequestingPasswordReset } =
    useForgotPassword();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    forgotPassword({
      body: {
        email: email.trim(),
        userType: UserTypeEnum.USER,
      },
    });
  };

  return (
    <PageContainerNoNav>
      <div className="flex">
        <div className="bg-text-base hidden min-h-[720px] w-[40%] md:flex" />

        <div className="flex min-h-screen grow flex-col justify-center px-4 text-center sm:px-8">
          <h2 className="text-text-base text-[40px]">Forgot Password?</h2>
          <p className="text-background-80">
            Enter your email to reset your password
          </p>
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
            </div>

            <ButtonShad
              type="submit"
              disabled={isRequestingPasswordReset}
              className="mt-12 w-full py-6"
            >
              {isRequestingPasswordReset ? (
                <>
                  <Spinner
                    strokeWidth={3}
                    className="text-background-base mr-2"
                  />
                </>
              ) : (
                'Reset Password'
              )}
            </ButtonShad>
          </form>
        </div>
      </div>
    </PageContainerNoNav>
  );
}
