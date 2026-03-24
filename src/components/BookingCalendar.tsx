'use client'

import { useState, useEffect } from 'react'
import { DayPicker } from 'react-day-picker'
import { format, isBefore, startOfToday, addDays } from 'date-fns'
import { it, enGB, de } from 'date-fns/locale'
import { useLanguage } from '@/lib/LanguageContext'
import 'react-day-picker/dist/style.css'

const WHATSAPP_NUMBER = "393880496719"

interface BookingCalendarProps {
  bookedDates?: Date[]
}

export default function BookingCalendar({ bookedDates = [] }: BookingCalendarProps) {
  const { lang, t } = useLanguage()
  const [selectedDate, setSelectedDate] = useState<Date | undefined>()
  // Only 'con' (with skipper) option is available
  const [guests, setGuests] = useState(2)
  const [name, setName] = useState('')
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [internalBookedDates, setInternalBookedDates] = useState<Date[]>(bookedDates)

  const today = startOfToday()
  const locale = lang === 'it' ? it : lang === 'en' ? enGB : de

  // Load booked dates from API on mount
  useEffect(() => {
    fetch('/api/admin/ical/config')
      .then(r => r.json())
      .then(data => {
        if (data.bookedDates) {
          const dates = data.bookedDates.map((d: string) => new Date(d))
          setInternalBookedDates(dates)
        }
      })
      .catch(() => {})
  }, [])

  // Disabled dates: past + already booked
  const disabledDays = [
    { before: addDays(today, 1) },
    ...internalBookedDates
  ]

  const formattedDate = selectedDate 
    ? format(selectedDate, 'EEEE d MMMM yyyy', { locale })
    : ''

  const buildWhatsAppMessage = () => {
    if (lang === 'it') {
      return `Ciao Natale! Vorrei prenotare un'escursione con Cannigionexperience.

📅 Data: ${formattedDate}
⛵ Tipo: Con Skipper
👥 Ospiti: ${guests}
👤 Nome: ${name}

Potete confermare la disponibilità? Grazie!`
    } else if (lang === 'en') {
      return `Hi Natale! I would like to book an excursion with Cannigionexperience.

📅 Date: ${formattedDate}
⛵ Type: With Skipper
👥 Guests: ${guests}
👤 Name: ${name}

Can you confirm availability? Thank you!`
    } else {
      return `Hallo Natale! Ich möchte einen Ausflug mit Cannigionexperience buchen.

📅 Datum: ${formattedDate}
⛵ Art: Mit Skipper
👥 Gäste: ${guests}
👤 Name: ${name}

Können Sie die Verfügbarkeit bestätigen? Danke!`
    }
  }

  const handleWhatsApp = () => {
    const message = buildWhatsAppMessage()
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  // Step labels
  const stepLabels = {
    1: lang === 'it' ? 'Data' : lang === 'en' ? 'Date' : 'Datum',
    2: lang === 'it' ? 'Dettagli' : lang === 'en' ? 'Details' : 'Details',
    3: lang === 'it' ? 'Conferma' : lang === 'en' ? 'Confirm' : 'Bestätigung',
  }

  return (
    <div className="booking-card bg-white border border-navy/[0.08] rounded-[2px] max-w-[560px] mx-auto overflow-hidden">
      {/* Progress steps */}
      <div className="flex border-b border-navy/[0.06]">
        {[1, 2, 3].map(s => (
          <div
            key={s}
            className={`flex-1 py-3.5 text-center font-[Jost] text-[11px] tracking-[0.15em] uppercase transition-all duration-300 border-b-2 ${
              step === s 
                ? 'text-sky border-sky' 
                : step > s 
                ? 'text-sky border-transparent' 
                : 'text-navy/30 border-transparent'
            }`}
          >
            {stepLabels[s as keyof typeof stepLabels]}
          </div>
        ))}
      </div>

      {/* STEP 1 — Date selection */}
      {step === 1 && (
        <div className="p-6 sm:p-8 pb-6">
          <p className="font-[Jost] text-[11px] tracking-[0.3em] uppercase text-sky mb-2">
            {t('booking_step1_label')}
          </p>
          <h3 className="font-[Cormorant_Garamond] italic text-[28px] text-navy mb-6 font-light">
            {t('booking_step1_title')}
          </h3>

          {/* DayPicker calendar */}
          <div className="flex justify-center">
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={disabledDays}
              locale={locale}
              fromDate={addDays(today, 1)}
              toDate={addDays(today, 365)}
              modifiersStyles={{
                selected: {
                  backgroundColor: '#0EA5E9',
                  color: 'white',
                  borderRadius: 0,
                },
                today: {
                  color: '#0EA5E9',
                  fontWeight: 700,
                },
                disabled: {
                  opacity: 0.3,
                  textDecoration: 'line-through',
                }
              }}
              className="rdp-custom"
            />
          </div>

          {/* Selected date display */}
          {selectedDate && (
            <div className="bg-sky/[0.06] border border-sky/20 px-4 py-3.5 mt-4 flex items-center gap-2.5">
              <span className="text-lg">📅</span>
              <div>
                <p className="font-[Jost] text-[11px] tracking-[0.2em] uppercase text-sky mb-0.5">
                  {t('booking_selected_date')}
                </p>
                <p className="font-[Cormorant_Garamond] italic text-lg text-navy capitalize">
                  {formattedDate}
                </p>
              </div>
            </div>
          )}

          {/* Note about season */}
          <p className="font-[Jost] text-xs text-navy/40 mt-4 text-center">
            {t('booking_season_note')}
          </p>

          {/* Next button */}
          <button
            onClick={() => selectedDate && setStep(2)}
            disabled={!selectedDate}
            className={`w-full py-4 mt-6 font-[Jost] text-[13px] tracking-[0.1em] uppercase border-none transition-colors ${
              selectedDate 
                ? 'bg-sky text-white cursor-pointer hover:bg-sky-dark' 
                : 'bg-navy/10 text-navy/30 cursor-not-allowed'
            }`}
          >
            {t('booking_continue')} →
          </button>
        </div>
      )}

      {/* STEP 2 — Details */}
      {step === 2 && (
        <div className="p-6 sm:p-8">
          <p className="font-[Jost] text-[11px] tracking-[0.3em] uppercase text-sky mb-2">
            {t('booking_step2_label')}
          </p>
          <h3 className="font-[Cormorant_Garamond] italic text-[28px] text-navy mb-6 font-light">
            {t('booking_step2_title')}
          </h3>

          {/* Number of guests */}
          <p className="font-[Jost] text-xs tracking-[0.15em] uppercase text-navy/50 mb-2.5">
            {t('booking_guests_label')}
          </p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 guests-grid">
            {[1,2,3,4,5,6,7,8].map(n => (
              <button
                key={n}
                onClick={() => setGuests(n)}
                className={`w-10 h-10 font-[Jost] text-sm rounded-[2px] transition-all duration-200 ${
                  guests === n 
                    ? 'bg-sky text-white border-2 border-sky' 
                    : 'bg-white text-navy border border-navy/[0.12] hover:border-navy/30'
                }`}
              >
                {n}
              </button>
            ))}
          </div>

          {/* Name */}
          <p className="font-[Jost] text-xs tracking-[0.15em] uppercase text-navy/50 mb-2.5">
            {t('booking_name_label')}
          </p>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={t('booking_name_placeholder')}
            className="w-full px-4 py-3.5 border border-navy/[0.15] rounded-[2px] font-[Jost] text-[15px] text-navy outline-none focus:border-sky transition-colors mb-6 box-border"
          />

          {/* Buttons */}
          <div className="flex gap-2.5">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3.5 border border-navy/[0.15] bg-transparent font-[Jost] text-xs tracking-[0.1em] uppercase cursor-pointer text-navy hover:border-navy/30 transition-colors"
            >
              ← {t('booking_back')}
            </button>
            <button
              onClick={() => name.trim() && setStep(3)}
              disabled={!name.trim()}
              className={`flex-[2] py-3.5 font-[Jost] text-xs tracking-[0.1em] uppercase border-none transition-colors ${
                name.trim() 
                  ? 'bg-sky text-white cursor-pointer hover:bg-sky-dark' 
                  : 'bg-navy/10 text-navy/30 cursor-not-allowed'
              }`}
            >
              {t('booking_continue')} →
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 — Confirm & WhatsApp */}
      {step === 3 && (
        <div className="p-6 sm:p-8">
          <p className="font-[Jost] text-[11px] tracking-[0.3em] uppercase text-sky mb-2">
            {t('booking_step3_label')}
          </p>
          <h3 className="font-[Cormorant_Garamond] italic text-[28px] text-navy mb-6 font-light">
            {t('booking_step3_title')}
          </h3>

          {/* Trust badges */}
          <div className="flex justify-center gap-3 mb-5 flex-wrap">
            <span className="font-jost text-[11px] text-navy/40">
              ★ Google 5.0 · 30 {lang === 'it' ? 'recensioni' : lang === 'de' ? 'Bewertungen' : 'reviews'}
            </span>
            <span className="text-navy/20">|</span>
            <span className="font-jost text-[11px] text-navy/40">
              <span className="text-[#00AA6C]">●</span> TripAdvisor ★★★★★
            </span>
          </div>

          {/* Summary card */}
          <div className="bg-[#F8F9FB] border border-navy/[0.08] px-5 py-5 mb-6 border-l-[3px] border-l-sky">
            {[
                { 
                  label: lang === 'it' ? 'Data' : lang === 'en' ? 'Date' : 'Datum', 
                  value: formattedDate,
                  capitalize: true
                },
                { 
                  label: lang === 'it' ? 'Tipo' : lang === 'en' ? 'Type' : 'Art',
                  value: lang === 'it' ? 'Con Skipper' : lang === 'en' ? 'With Skipper' : 'Mit Skipper'
                },
                { 
                  label: lang === 'it' ? 'Ospiti' : lang === 'en' ? 'Guests' : 'Gäste',
                  value: `${guests} ${lang === 'it' ? 'persone' : lang === 'en' ? 'people' : 'Personen'}`
                },
                { 
                  label: lang === 'it' ? 'Nome' : lang === 'en' ? 'Name' : 'Name',
                  value: name
                }
              ].map((row, i) => (
                <div 
                  key={i} 
                  className={`flex justify-between py-2 ${
                    i < 3 ? 'border-b border-navy/[0.06]' : ''
                  }`}
                >
                  <span className="font-[Jost] text-xs text-navy/40 uppercase tracking-[0.1em]">
                    {row.label}
                  </span>
                  <span className={`font-[Cormorant_Garamond] italic text-base text-navy ${
                    row.capitalize ? 'capitalize' : ''
                  }`}>
                    {row.value}
                  </span>
                </div>
              ))}
          </div>

          {/* WhatsApp info */}
          <div className="bg-[rgba(37,211,102,0.06)] border border-[rgba(37,211,102,0.2)] px-4 py-3.5 mb-5 flex items-start gap-2.5">
            <span className="text-xl">💬</span>
            <p className="font-[Jost] text-[13px] text-navy leading-relaxed">
              {t('booking_whatsapp_info')}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-2.5">
            <button
              onClick={() => setStep(2)}
              className="flex-1 py-3.5 border border-navy/[0.15] bg-transparent font-[Jost] text-xs tracking-[0.1em] uppercase cursor-pointer text-navy hover:border-navy/30 transition-colors"
            >
              ← {t('booking_back')}
            </button>
            <button
              onClick={handleWhatsApp}
              className="flex-[2] py-4 bg-[#25D366] text-white border-none font-[Jost] text-[13px] tracking-[0.1em] uppercase cursor-pointer flex items-center justify-center gap-2 hover:bg-[#22c35e] transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {t('booking_whatsapp_button')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
