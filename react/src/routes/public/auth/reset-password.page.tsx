import { useResetPassword } from '@/api/auth/auth.api';
import { UserTypeEnum } from '@/api/common/types/my-profile.type';
import { CookieKeys } from '@/common/constants/keys.constants';
import { RoutesConst } from '@/common/constants/routes.constant';
import { PasswordInput } from '@/components/custom-ui/password-input';
import PageContainerNoNav from '@/components/page-container-no-nav';
import { ButtonShad } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { getCookie } from '@/helpers/cookie.helper';
import { useAppNavigate } from '@/hooks/use-app-navigate.hook';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

export default function LoginPage() {
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigate = useAppNavigate();

  useEffect(() => {
    const forgotPasswordEmail = getCookie(CookieKeys.FORGOT_PASSWORD_EMAIL);
    const forgotPasswordCode = getCookie(CookieKeys.FORGOT_PASSWORD_CODE);

    if (!forgotPasswordEmail || !forgotPasswordCode) {
      navigate(RoutesConst.LOGIN);
      console.log(forgotPasswordEmail, forgotPasswordCode);
      return;
    }

    setEmail(forgotPasswordEmail);
    setCode(forgotPasswordCode);
  }, []);

  const { mutate: resetPassword, isLoading: isResettingPassword } =
    useResetPassword();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!password.trim) return;

    resetPassword({
      body: {
        email,
        code: code.trim(),
        userType: UserTypeEnum.USER,
        password,
      },
    });
  };

  return (
    <PageContainerNoNav>
      <div className="flex">
        <div className="bg-text-base hidden min-h-[720px] w-[40%] md:flex" />

        <div className="flex min-h-screen grow flex-col justify-center px-4 text-center sm:px-8">
          <h2 className="text-text-base text-[40px]">Reset Password</h2>
          <p className="text-background-80">Enter new password</p>
          <form onSubmit={handleSubmit}>
            <div className="mt-8 flex flex-col gap-4">
              <PasswordInput value={password} onChange={setPassword} />
              <PasswordInput
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={setConfirmPassword}
              />
            </div>

            <ButtonShad
              type="submit"
              disabled={isResettingPassword}
              className="mt-12 w-full py-6"
            >
              {isResettingPassword ? (
                <>
                  <Spinner
                    strokeWidth={3}
                    className="text-background-base mr-2"
                  />
                </>
              ) : (
                'Reset'
              )}
            </ButtonShad>
          </form>
        </div>
      </div>
    </PageContainerNoNav>
  );
}
