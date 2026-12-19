import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/site'
import LeadForm from './LeadForm'

const title = '5 הטעויות שהורסות סלון קטן'
const description =
  'מדריך חינמי מאילה כהן: חמש טעויות שמקטינות סלון, ומה עושים במקום כל אחת מהן, בלי לשבור קיר אחד.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl('/salon') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/salon'),
    images: [{ url: absoluteUrl('/project-images/luxury-salon/1.jpg'), width: 1200, height: 800 }],
  },
}

const pdf =
  'https://drive.google.com/file/d/1uEH5bZV9pZn97G2ggVqtE81jVpTYJdMT/view?usp=drivesdk'
const whatsapp = 'https://wa.me/972507374292?text=%D7%97%D7%93%D7%A8'

const inside = [
  'טעות 1: ספה צמודה לקיר, ולמה 10 ס"מ משנים הכול',
  'טעות 2: שטיח קטן מדי, הטריק הכי זול להגדלת חדר',
  'טעות 3: תאורה אחת מהתקרה, ושלוש השכבות שבונות אווירה',
  'טעות 4: יותר מדי צבעים, וצבע דומיננטי אחד בהרבה טקסטורות',
  'טעות 5: קונים ריהוט לפני שמודדים, וחמש הדקות שחוסכות החזרה',
]

export default function SalonGuidePage() {
  return (
    <div className="min-h-dvh bg-secondary px-5 py-10 md:py-16">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <p className="text-xs tracking-[0.2em] text-gray-500">מדריך חינמי</p>
        <h1 className="mt-3 text-3xl font-light leading-tight text-dark md:text-4xl">{title}</h1>
        <p className="mt-3 text-base font-light text-gray-600">
          איך סלון קטן מפסיק להרגיש קטן, בלי לשבור קיר אחד ובלי לקנות הכול מחדש
        </p>

        <a href={pdf} target="_blank" rel="noopener" className="mt-8 block w-full shadow-lg">
          <img
            src="/project-images/luxury-salon/1.jpg"
            alt="סלון מעוצב בסגנון אילה כהן"
            width={1200}
            height={800}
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

        <p className="mt-10 text-sm font-light text-gray-600">
          רוצים לראות איך החדר שלכם עצמו יכול להיראות? הדמיית חדר אחד, 3 כיווני עיצוב תוך 48
          שעות, 390 ₪ במחיר היכרות.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-12 w-full items-center justify-center border border-dark bg-white px-6 py-3 text-sm font-medium text-dark transition hover:bg-dark hover:text-white"
        >
          כתבו לי "חדר" בוואטסאפ
        </a>

        <LeadForm />

        <a href="/" className="mt-10 inline-block" aria-label="לאתר של אילה כהן">
          <img src="/logo-transparent.png" alt="" className="h-14 w-auto opacity-80" />
        </a>
      </div>
    </div>
  )
}
