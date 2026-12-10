import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/site'

const title = 'המדריך לתאורה נכונה בבית'
const description =
  'מדריך חינמי מאילה כהן: איך לתכנן תאורה שהופכת כל חלל למעוצב, גם בלי להחליף אף פריט ריהוט.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl('/teura') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/teura'),
    images: [{ url: absoluteUrl('/lighting-guide-cover.jpg'), width: 900, height: 1273 }],
  },
}

const pdf = '/lighting-guide.pdf'
const whatsapp = 'https://wa.me/message/K5HY32EGIVTFK1'

const inside = [
  'הטעות שאני רואה כמעט בכל בית',
  'שלוש שכבות האור שהופכות חלל למעוצב',
  'ארבעה סוגי גופי תאורה ומתי להשתמש בכל אחד',
  'איזה גוון אור מתאים לכל חדר',
  'טיפים למטבח, לסלון ולחדר השינה',
  "צ'קליסט לתכנון תאורה לפני שיפוץ",
]

export default function LightingGuidePage() {
  return (
    <div className="min-h-dvh bg-secondary px-5 py-10 md:py-16">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <p className="text-xs tracking-[0.2em] text-gray-500">מדריך חינמי · מהדורת חנוכה</p>
        <h1 className="mt-3 text-3xl font-light leading-tight text-dark md:text-4xl">{title}</h1>
        <p className="mt-3 text-base font-light text-gray-600">
          איך לתכנן תאורה שהופכת כל חלל למעוצב – גם בלי להחליף אף פריט ריהוט
        </p>

        <a href={pdf} target="_blank" rel="noopener" className="mt-8 block w-56 shadow-lg">
          <img
            src="/lighting-guide-cover.jpg"
            alt="כריכת המדריך לתאורה נכונה בבית"
            width={900}
            height={1273}
            className="h-auto w-full"
          />
        </a>

        <a
          href={pdf}
          target="_blank"
          rel="noopener"
          className="mt-8 flex min-h-14 w-full items-center justify-center bg-dark px-6 py-4 text-base font-medium text-white transition hover:bg-gray-800"
        >
          להורדת המדריך במתנה
        </a>

        <span className="mt-10 block h-px w-10 bg-accent" aria-hidden="true" />
        <h2 className="mt-6 text-lg font-light text-dark">מה תמצאו במדריך?</h2>
        <ul className="mt-4 w-full space-y-2 text-right text-sm font-light text-gray-700">
          {inside.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm font-light text-gray-600">רוצים ליווי בתכנון התאורה בבית שלכם?</p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-12 w-full items-center justify-center border border-dark bg-white px-6 py-3 text-sm font-medium text-dark transition hover:bg-dark hover:text-white"
        >
          דברו איתי בוואטסאפ
        </a>

        <a href="/" className="mt-10 inline-block" aria-label="לאתר של אילה כהן">
          <img src="/logo-transparent.png" alt="" className="h-14 w-auto opacity-80" />
        </a>
      </div>
    </div>
  )
}
