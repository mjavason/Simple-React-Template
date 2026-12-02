import type { UserTypeEnum } from './my-profile.type';

export type LoginInputType = {
  email: string;
  password: string;
  userType: UserTypeEnum;
};

export type ForgotPasswordInputType = {
  email: string;
  userType: UserTypeEnum;
};

export type ResetPasswordInputType = {
  email: string;
  code: string;
  password: string;
  userType: UserTypeEnum;
};

export type VerifyCodeInputType = {
  email: string;
  code: string;
  userType: UserTypeEnum;
  tokenType: TokenTypeEnum;
};

export type FirebaseAuthInputType = {
  token: string;
  userType: string;
};

export type RegisterInputType = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  userType: string;
};

export type LoginResponseType = {
  email: string;
  isEmailVerified: boolean;
  uuid: string;
  token: string;
  refreshToken: string;
  isExpressRegistration: boolean;
  userType: string;
  hasActiveSubscription: boolean;
};

export enum TokenTypeEnum {
  PASSWORD_RESET = 'password_reset',
  EMAIL_CONFIRM = 'email_confirm',
  PHONE_CONFIRM = 'phone_confirm',
  REFRESH_TOKEN = 'refresh_token',
  TWO_FACTOR = 'two_factor',
}
