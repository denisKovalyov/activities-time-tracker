import { ReactNode } from 'react';

const TITLE_CLASSES =
  'text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em]';

export const AuthHeading = ({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) => (
  <div className="flex flex-col gap-2 text-center lg:text-left">
    <h1 className={TITLE_CLASSES}>{title}</h1>
    {children && <p className="text-muted-foreground">{children}</p>}
  </div>
);
