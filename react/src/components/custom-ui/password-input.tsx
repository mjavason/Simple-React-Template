import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { ButtonShad } from '../ui/button';
import { Field, FieldError } from '../ui/field';
import { Input } from '../ui/input';

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function PasswordInput({ value, onChange, error }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Field className="flex flex-col gap-4">
      <div className="relative">
        <Input
          id="password"
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter your password"
        />

        <ButtonShad
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setVisible((prev) => !prev)}
          className="absolute right-0 bottom-1 bg-transparent px-3 hover:bg-transparent"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          {visible ? (
            <EyeOff className="text-text-base size-4" />
          ) : (
            <Eye className="text-text-base size-4" />
          )}
        </ButtonShad>
        {/* </div> */}
      </div>

      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
