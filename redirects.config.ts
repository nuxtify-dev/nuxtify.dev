import type { NitroConfig } from 'nitropack/types'

export const redirects: NitroConfig['routeRules'] = {
  // Temporary

  // Permanent
  '/cms': { redirect: { to: '/pro', statusCode: 301 } },
  '/early-access': { redirect: { to: '/pro', statusCode: 301 } },
}
