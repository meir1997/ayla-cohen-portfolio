'use client'

import { useState } from 'react'

export default function LeadForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [room, setRoom] = useState('סלון')
  const [note, setNote] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const lines = [
      'היי אילה, אני רוצה הדמיית חדר ב-390 ₪.',
      `שם: ${name}`,
      `טלפון: ${phone}`,
      `חדר: ${room}`,
    ]
    if (note.trim()) lines.push(`הערה: ${note.trim()}`)
    const text = encodeURIComponent(lines.join('\n'))
    window.open(`https://wa.me/972507374292?text=${text}`, '_blank')
  }

  const field =
    'w-full border border-gray-300 bg-white px-4 py-3 text-right text-sm font-light text-dark outline-none focus:border-dark'

  return (
    <form onSubmit={submit} className="mt-6 w-full space-y-3 text-right">
      <input
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="שם מלא"
        className={field}
      />
      <input
        required
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="טלפון"
        inputMode="tel"
        className={field}
      />
      <select value={room} onChange={(e) => setRoom(e.target.value)} className={field}>
        <option>סלון</option>
        <option>חדר שינה</option>
        <option>חדר ילדים</option>
        <option>מטבח</option>
        <option>חדר אחר</option>
      </select>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="משהו שחשוב שנדע? (לא חובה)"
        rows={2}
        className={field}
      />
      <button
        type="submit"
        className="flex min-h-12 w-full items-center justify-center bg-dark px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
      >
        השאירו פרטים ונחזור אליכם
      </button>
      <p className="text-center text-xs font-light text-gray-500">
        הפרטים נשלחים בוואטסאפ לאילה, בלי ספאם ובלי התחייבות.
      </p>
    </form>
  )
}
