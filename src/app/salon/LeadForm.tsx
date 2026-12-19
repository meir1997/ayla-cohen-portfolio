'use client'

import { useState } from 'react'

export default function LeadForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [room, setRoom] = useState('סלון')
  const [size, setSize] = useState('')
  const [keep, setKeep] = useState('')
  const [budget, setBudget] = useState('עד 10,000 ₪')
  const [style, setStyle] = useState('רגוע וניטרלי')
  const [avoid, setAvoid] = useState('')
  const [who, setWho] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const lines = [
      'היי אילה, אני רוצה הדמיית חדר ב-390 ₪.',
      `שם: ${name}`,
      `טלפון: ${phone}`,
      `חדר: ${room}`,
    ]
    if (size.trim()) lines.push(`מידות: ${size.trim()}`)
    if (keep.trim()) lines.push(`חייב להישאר: ${keep.trim()}`)
    lines.push(`תקציב לשינוי: ${budget}`)
    lines.push(`סגנון מועדף: ${style}`)
    if (avoid.trim()) lines.push(`צבעים שלא רוצים: ${avoid.trim()}`)
    if (who.trim()) lines.push(`מי גר בבית: ${who.trim()}`)
    lines.push('אשלח תמונה של החדר כאן בצ׳אט.')
    const text = encodeURIComponent(lines.join('\n'))
    window.open(`https://wa.me/972507374292?text=${text}`, '_blank')
  }

  const field =
    'w-full border border-gray-300 bg-white px-4 py-3 text-right text-sm font-light text-dark outline-none focus:border-dark'
  const label = 'block text-right text-xs font-medium text-gray-600'

  return (
    <form onSubmit={submit} className="mt-6 w-full space-y-3 text-right">
      <div>
        <label className={label}>שם מלא</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </div>
      <div>
        <label className={label}>טלפון</label>
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          className={field}
        />
      </div>
      <div>
        <label className={label}>איזה חדר?</label>
        <select value={room} onChange={(e) => setRoom(e.target.value)} className={field}>
          <option>סלון</option>
          <option>חדר שינה</option>
          <option>חדר ילדים</option>
          <option>מטבח</option>
          <option>חדר אחר</option>
        </select>
      </div>
      <div>
        <label className={label}>מידות החדר (אורך × רוחב, בערך)</label>
        <input
          value={size}
          onChange={(e) => setSize(e.target.value)}
          placeholder="למשל 4 על 3.5 מטר"
          className={field}
        />
      </div>
      <div>
        <label className={label}>מה חייב להישאר בחדר?</label>
        <input
          value={keep}
          onChange={(e) => setKeep(e.target.value)}
          placeholder="למשל הספה והטלוויזיה"
          className={field}
        />
      </div>
      <div>
        <label className={label}>תקציב לשינוי</label>
        <select value={budget} onChange={(e) => setBudget(e.target.value)} className={field}>
          <option>עד 5,000 ₪</option>
          <option>עד 10,000 ₪</option>
          <option>עד 20,000 ₪</option>
          <option>מעל 20,000 ₪</option>
        </select>
      </div>
      <div>
        <label className={label}>סגנון מועדף</label>
        <select value={style} onChange={(e) => setStyle(e.target.value)} className={field}>
          <option>רגוע וניטרלי</option>
          <option>מודרני קלאסי חם</option>
          <option>החתימה של אילה</option>
          <option>עוד לא יודעים, תפתיעי אותנו</option>
        </select>
      </div>
      <div>
        <label className={label}>צבעים שלא רוצים</label>
        <input value={avoid} onChange={(e) => setAvoid(e.target.value)} className={field} />
      </div>
      <div>
        <label className={label}>מי גר בבית?</label>
        <input
          value={who}
          onChange={(e) => setWho(e.target.value)}
          placeholder="למשל זוג עם תינוק וכלב"
          className={field}
        />
      </div>
      <button
        type="submit"
        className="flex min-h-12 w-full items-center justify-center bg-dark px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
      >
        שלחו את פרטי החדר בוואטסאפ
      </button>
      <p className="text-center text-xs font-light text-gray-500">
        אחרי השליחה צרפו תמונה של החדר בצ׳אט, ונחזור אליכם עם פרטי התשלום בביט.
      </p>
    </form>
  )
}
