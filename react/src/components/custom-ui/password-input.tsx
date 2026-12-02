import { Field, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { ButtonShad } from '../ui/button';

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}

export function PasswordInput({
  placeholder,
  value,
  onChange,
  error,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Field className="flex flex-col gap-4">
      <div className="relative">
        <Input
          id="password"
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? 'Password'}
        />

        <ButtonShad
          type="button"
          variant="transparent"
          size="icon"
          onClick={() => setVisible((prev) => !prev)}
          className="absolute right-0 bottom-1 px-3"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          {visible ? (
            <EyeOff className="text-text-base size-4" />
          ) : (
            <Eye className="text-text-base size-4" />
          )}
        </ButtonShad>
      </div>

      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
