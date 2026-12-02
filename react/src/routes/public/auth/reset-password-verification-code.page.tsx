import { useVerifyCode } from '@/api/auth/auth.api';
import { TokenTypeEnum } from '@/api/common/types/auth.type';
import { UserTypeEnum } from '@/api/common/types/my-profile.type';
import { VerificationCodeLength } from '@/common/constants/index.constants';
import { CookieKeys } from '@/common/constants/keys.constants';
import { RoutesConst } from '@/common/constants/routes.constant';
import PageContainerNoNav from '@/components/page-container-no-nav';
import { ButtonShad } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { getCookie } from '@/helpers/cookie.helper';
import { useAppNavigate } from '@/hooks/use-app-navigate.hook';
import { useEffect, useState } from 'react';

export default function LoginPage() {
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useAppNavigate();

  useEffect(() => {
    const forgotPasswordEmail = getCookie(CookieKeys.FORGOT_PASSWORD_EMAIL);
    if (!forgotPasswordEmail) {
      navigate(RoutesConst.LOGIN);
      return;
    }

    setEmail(forgotPasswordEmail);
  }, []);

  const { mutate: verifyCode, isLoading: isVerifyingCode } = useVerifyCode();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!code.trim()) return;
    verifyCode({
      body: {
        email,
        code: code.trim(),
        userType: UserTypeEnum.USER,
        tokenType: TokenTypeEnum.PASSWORD_RESET,
      },
    });
  };

  return (
    <PageContainerNoNav>
      <div className="flex">
        <div className="bg-text-base hidden min-h-[720px] w-[40%] md:flex" />

        <div className="flex min-h-screen grow flex-col justify-center px-4 text-center sm:px-8">
          <h2 className="text-text-base text-[40px]">Verification Code</h2>
          <p className="text-background-80">
            We sent a {VerificationCodeLength}-digit code to your code
          </p>
          <form onSubmit={handleSubmit}>
            <div className="mt-8 flex flex-col gap-4">
              <Input
                id="code"
                type="number"
                placeholder="Code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                autoComplete="code"
                required
              />
            </div>

            <ButtonShad
              type="submit"
              disabled={isVerifyingCode}
              className="mt-12 w-full py-6"
            >
              {isVerifyingCode ? (
                <>
                  <Spinner
                    strokeWidth={3}
                    className="text-background-base mr-2"
                  />
                </>
              ) : (
                'Verify'
              )}
            </ButtonShad>
          </form>
        </div>
      </div>
    </PageContainerNoNav>
  );
}
