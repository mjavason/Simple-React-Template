import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { REGEXP_ONLY_DIGITS } from 'input-otp';

export function OtpCodeInput({
  codeLength,
  onChange,
}: {
  codeLength?: number;
  onChange: (value: string) => void;
}) {
  const inputLength = codeLength ?? 6;

  return (
    <InputOTP
      id="digits-only"
      maxLength={inputLength}
      pattern={REGEXP_ONLY_DIGITS}
      onChange={(newValue) => onChange(newValue)}
    >
      <InputOTPGroup className="flex w-full justify-center gap-4">
        {Array.from({ length: inputLength }, (_, index) => (
          <InputOTPSlot
            className="size-12 text-[32px]"
            key={index}
            index={index}
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}
