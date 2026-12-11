import type { CSSProperties, ReactNode } from 'react';
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components';

import { APP_SHORT_NAME } from '@/lib/app-name';

// Email clients don't support CSS variables, so the app colours are repeated
// here as hex values of the light theme
const COLORS = {
  page: '#F3F6F6',
  card: '#FFFFFF',
  border: '#DCE5E7',
  foreground: '#0B1A21',
  text: '#33505A',
  muted: '#5B7480',
  accent: '#F5B841',
  link: '#7A5200',
};

const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const body: CSSProperties = {
  margin: 0,
  backgroundColor: COLORS.page,
  fontFamily: FONT,
  color: COLORS.foreground,
};
const container: CSSProperties = { maxWidth: '520px', padding: '32px 16px' };
const brand: CSSProperties = {
  margin: 0,
  fontSize: '18px',
  fontWeight: 800,
  lineHeight: '36px',
  color: COLORS.foreground,
};
const card: CSSProperties = {
  marginTop: '20px',
  padding: '32px',
  backgroundColor: COLORS.card,
  border: `1px solid ${COLORS.border}`,
  borderRadius: '20px',
};
const heading: CSSProperties = {
  margin: '0 0 12px',
  fontSize: '24px',
  fontWeight: 800,
  lineHeight: '30px',
  color: COLORS.foreground,
};
const paragraph: CSSProperties = {
  margin: '0 0 16px',
  fontSize: '16px',
  lineHeight: '25px',
  color: COLORS.text,
};
const button: CSSProperties = {
  padding: '14px 28px',
  backgroundColor: COLORS.accent,
  borderRadius: '999px',
  fontSize: '16px',
  fontWeight: 800,
  color: COLORS.foreground,
  textDecoration: 'none',
};
const divider: CSSProperties = {
  margin: '28px 0 20px',
  borderColor: COLORS.border,
};
const small: CSSProperties = {
  margin: '0 0 12px',
  fontSize: '13px',
  lineHeight: '20px',
  color: COLORS.muted,
};
const link: CSSProperties = { color: COLORS.link, wordBreak: 'break-all' };
const footer: CSSProperties = {
  ...small,
  margin: '18px 0 0',
  textAlign: 'center',
};

export const EmailLayout = ({
  origin,
  preview,
  title,
  action,
  note,
  children,
}: {
  origin: string;
  preview: string;
  title: string;
  action: { label: string; href: string };
  note: string;
  children: ReactNode;
}) => {
  const supportEmail = process.env.APP_SUPPORT_EMAIL;

  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Section>
            <table role="presentation" cellPadding={0} cellSpacing={0}>
              <tbody>
                <tr>
                  <td style={{ paddingRight: '10px' }}>
                    <Img
                      src={`${origin}/email-logo.png`}
                      width="36"
                      height="36"
                      alt=""
                    />
                  </td>
                  <td>
                    <Text style={brand}>{APP_SHORT_NAME}</Text>
                  </td>
                </tr>
              </tbody>
            </table>
          </Section>
          <Section style={card}>
            <Heading as="h1" style={heading}>
              {title}
            </Heading>
            <Text style={paragraph}>{children}</Text>
            <Section style={{ margin: '24px 0 0' }}>
              <Button href={action.href} style={button}>
                {action.label}
              </Button>
            </Section>
            <Hr style={divider} />
            <Text style={small}>
              Button not working? Paste this link into your browser:
              <br />
              <Link href={action.href} style={link}>
                {action.href}
              </Link>
            </Text>
            <Text style={{ ...small, margin: 0 }}>{note}</Text>
          </Section>
          {supportEmail && (
            <Text style={footer}>
              Questions? Write to{' '}
              <Link href={`mailto:${supportEmail}`} style={link}>
                {supportEmail}
              </Link>
            </Text>
          )}
        </Container>
      </Body>
    </Html>
  );
};
