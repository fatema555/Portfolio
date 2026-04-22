import type { AppProps } from 'next/app'
import Head from 'next/head'
import { useEffect } from 'react'
import '../styles/globals.css'
import { PERSON } from '../data'

export default function App({ Component, pageProps }: AppProps) {
  // Persist theme across reloads
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'light') document.documentElement.classList.add('light')
  }, [])

  return (
    <>
      <Head>
        <title>{`${PERSON.firstName} ${PERSON.lastName} — Full Stack Engineer`}</title>
        <meta name="description" content={PERSON.tagline} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
