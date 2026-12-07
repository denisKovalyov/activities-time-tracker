import { clsx } from 'clsx';
import { CheckCircle, Minus, WarningCircle } from '@phosphor-icons/react';
import {
  LENGTH_REQUIREMENT,
  UPPER_LOWER_CASE_REQUIREMENT,
  NUMBER_REQUIREMENT,
  SPECIAL_CHAR_REQUIREMENT,
  ASCII_REQUIREMENT,
} from '@/lib/validation';
import type { Requirement } from '@/lib/validation';

type PasswordTooltipProps = {
  requirements: Requirement[];
  markAsError: boolean;
};

const RULES: Requirement[] = [
  LENGTH_REQUIREMENT,
  UPPER_LOWER_CASE_REQUIREMENT,
  NUMBER_REQUIREMENT,
  SPECIAL_CHAR_REQUIREMENT,
];

export function PasswordTooltip({
  requirements,
  markAsError,
}: PasswordTooltipProps) {
  const renderItem = (requirement: Requirement) => {
    const isFulfilled = !requirements.includes(requirement);
    const Icon = isFulfilled
      ? CheckCircle
      : markAsError
        ? WarningCircle
        : Minus;

    return (
      <li
        key={requirement}
        className={clsx('mb-1 flex items-center', {
          'text-destructive': !isFulfilled && markAsError,
          'text-success': isFulfilled,
        })}
      >
        <Icon size="12" weight="bold" className="mr-2" />
        <span>{requirement}</span>
      </li>
    );
  };

  const hasNonLatin = requirements.includes(ASCII_REQUIREMENT);

  return (
    <div>
      <p className="mb-2 mt-1 font-medium">Password should have:</p>
      <ul>
        {RULES.map((requirement) => renderItem(requirement))}
        {/* Shown only when broken, so it is always an error. Always rendered,
            so its height can animate. */}
        <li
          aria-hidden={!hasNonLatin}
          className={clsx(
            'grid transition-[grid-template-rows,opacity] duration-200',
            hasNonLatin
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0',
          )}
        >
          <div className="overflow-hidden">
            <div className="mb-1 flex items-center text-destructive">
              <WarningCircle size="12" weight="bold" className="mr-2" />
              <span>{ASCII_REQUIREMENT}</span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
}
