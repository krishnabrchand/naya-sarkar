import Script from 'next/script'
import React from 'react'

/**
 * Google Tag Manager container ID, e.g. `GTM-ABC1234`, from the server-only `GTM_ID`
 * env var (Vercel → Project → Settings → Environment Variables). These are Server
 * Components, so the value is read on the server and written into the HTML; it never
 * needs a `NEXT_PUBLIC_` prefix. Redeploy after changing it.
 */
function getGtmId(): string | null {
  const id = process.env.GTM_ID?.trim()
  return id && /^GTM-[A-Z0-9]+$/.test(id) ? id : null
}

/** Loads GTM once per page. Renders nothing when no valid container ID is configured. */
export const GoogleTagManagerScript: React.FC = () => {
  const gtmId = getGtmId()
  if (!gtmId) return null

  return (
    <Script
      id="google-tag-manager"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
(function(d,id){var f=d.getElementsByTagName('script')[0],j=d.createElement('script');
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+id;f.parentNode.insertBefore(j,f);
})(document,'${gtmId}');
`,
      }}
    />
  )
}

/** Fallback for visitors with JavaScript disabled. Place right after the opening <body>. */
export const GoogleTagManagerNoScript: React.FC = () => {
  const gtmId = getGtmId()
  if (!gtmId) return null

  return (
    <noscript>
      <iframe
        height="0"
        src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
        width="0"
      />
    </noscript>
  )
}
