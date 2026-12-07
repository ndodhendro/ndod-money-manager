import packageJson from '../../package.json'
import { supabaseUrl } from './supabase'

const DEFAULT_APP_NAME = 'Ndod Budget'
const DEFAULT_LOGO_PATH =
  '/storage/v1/object/public/ndod-budget/logo/ndod-budget-logo-transparent.png'

function readEnv(value: string | undefined): string {
  return (value ?? '').trim()
}

/** Visible product name. Set `VITE_APP_NAME` per deployment. */
export const APP_NAME = readEnv(import.meta.env.VITE_APP_NAME) || DEFAULT_APP_NAME

const logoUrlOverride = readEnv(import.meta.env.VITE_APP_LOGO_URL)
const logoPath = readEnv(import.meta.env.VITE_APP_LOGO_PATH) || DEFAULT_LOGO_PATH

/**
 * In-app mark. A full `VITE_APP_LOGO_URL` wins (for example `./pwa-512.png`).
 * Otherwise the logo is the public object on the same Supabase project as
 * `VITE_SUPABASE_URL`.
 */
export const APP_LOGO_URL = logoUrlOverride
  ? logoUrlOverride
  : supabaseUrl
    ? `${supabaseUrl.replace(/\/+$/, '')}${
        logoPath.startsWith('/') ? logoPath : `/${logoPath}`
      }`
    : ''

export const APP_VERSION = packageJson.version
