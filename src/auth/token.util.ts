import { UnauthorizedException } from '@nestjs/common';

/**
 * Stand-in for a real auth guard. AuthService currently returns
 * `stub-token-<phone>` from /auth/login — this just unpacks that to
 * identify "me". Replace with a JwtAuthGuard + @CurrentUser() decorator
 * once AuthService issues real JWTs (see its TODO).
 */
export function phoneFromAuthHeader(authHeader: string | undefined): string {
  if (!authHeader?.startsWith('Bearer stub-token-')) {
    throw new UnauthorizedException('Missing or invalid Authorization header');
  }
  return authHeader.replace('Bearer stub-token-', '');
}

/** Same as {@link phoneFromAuthHeader}, but for routes open to anonymous
 * callers that personalize only when a token happens to be present. */
export function tryPhoneFromAuthHeader(authHeader: string | undefined): string | undefined {
  return authHeader?.startsWith('Bearer stub-token-')
    ? authHeader.replace('Bearer stub-token-', '')
    : undefined;
}
