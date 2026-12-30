import { PendingFieldsetLink } from '@/ui/common/form/pending-fieldset';

export const LinkPrompt = ({
  text,
  href,
  children,
}: {
  text: string;
  href: string;
  children: string;
}) => (
  <p className="text-center text-[15px] text-muted-foreground">
    {text}{' '}
    <PendingFieldsetLink
      href={href}
      className="font-bold text-primary hover:underline"
    >
      {children}
    </PendingFieldsetLink>
  </p>
);
