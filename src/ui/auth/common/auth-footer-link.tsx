import Link from 'next/link';

export const AuthFooterLink = ({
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
    <Link href={href} className="font-bold text-primary hover:underline">
      {children}
    </Link>
  </p>
);
