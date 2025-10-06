import React, { useState, useCallback } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { cn } from '@/utils/cn';

type NumberFormat = 'decimal' | 'hex' | 'binary';

interface NumberInputProps {
  value: string;
  onChange: (value: string) => void;
  format?: NumberFormat;
  onFormatChange?: (format: NumberFormat) => void;
  placeholder?: string;
  className?: string;
  error?: string;
  label?: string;
  allowFormatSwitching?: boolean;
  maxLength?: number;
}

const formatLabels: Record<NumberFormat, string> = {
  decimal: 'Dec',
  hex: 'Hex',
  binary: 'Bin',
};

const formatValidators: Record<NumberFormat, RegExp> = {
  decimal: /^[0-9]*$/,
  hex: /^[0-9a-fA-F]*$/,
  binary: /^[01]*$/,
};

export function NumberInput({
  value,
  onChange,
  format = 'decimal',
  onFormatChange,
  placeholder,
  className,
  error,
  label,
  allowFormatSwitching = true,
  maxLength,
}: NumberInputProps) {
  const [internalError, setInternalError] = useState<string>('');

  const validateInput = useCallback(
    (input: string): boolean => {
      const validator = formatValidators[format];
      return validator.test(input);
    },
    [format]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    
    if (maxLength && newValue.length > maxLength) {
      setInternalError(`Maximum length is ${maxLength} characters`);
      return;
    }

    if (newValue === '' || validateInput(newValue)) {
      setInternalError('');
      onChange(newValue);
    } else {
      setInternalError(`Invalid ${format} format`);
    }
  };

  const handleFormatChange = (newFormat: NumberFormat) => {
    if (onFormatChange) {
      onFormatChange(newFormat);
      setInternalError('');
    }
  };

  const getPlaceholder = () => {
    if (placeholder) return placeholder;
    switch (format) {
      case 'hex':
        return 'Enter hexadecimal value...';
      case 'binary':
        return 'Enter binary value...';
      default:
        return 'Enter decimal value...';
    }
  };

  const displayError = error || internalError;

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            value={value}
            onChange={handleInputChange}
            placeholder={getPlaceholder()}
            className={cn(
              displayError && 'border-destructive focus-visible:border-destructive'
            )}
            maxLength={maxLength}
          />
        </div>
        
        {allowFormatSwitching && (
          <div className="flex rounded-md border border-input">
            {Object.entries(formatLabels).map(([fmt, label]) => (
              <Button
                key={fmt}
                variant={format === fmt ? 'default' : 'ghost'}
                size="sm"
                className={cn(
                  'rounded-none border-0 px-3 py-1 text-xs',
                  fmt !== 'binary' && 'border-r border-input',
                  format === fmt && 'bg-primary text-primary-foreground'
                )}
                onClick={() => handleFormatChange(fmt as NumberFormat)}
              >
                {label}
              </Button>
            ))}
          </div>
        )}
      </div>
      
      {displayError && (
        <p className="text-xs text-destructive">{displayError}</p>
      )}
      
      {format === 'hex' && value && (
        <p className="text-xs text-muted-foreground">
          Decimal: {parseInt(value, 16) || 0}
        </p>
      )}
      
      {format === 'binary' && value && (
        <p className="text-xs text-muted-foreground">
          Decimal: {parseInt(value, 2) || 0}
        </p>
      )}
    </div>
  );
}