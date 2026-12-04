const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const MONTH_ABBREVIATIONS = MONTHS.map((month) => month.slice(0, 3).toUpperCase())

export function isValidEventDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
}

export function getConfirmedEventDates(event) {
  if (event.dateStatus !== 'confirmed' || !isValidEventDate(event.startDate)) return null

  const endDate = event.endDate || event.startDate
  if (!isValidEventDate(endDate) || endDate < event.startDate) return null

  return { startDate: event.startDate, endDate }
}

export function getEventDateGroup(event, now = new Date()) {
  const dates = getConfirmedEventDates(event)
  if (!dates) return 'seasonal'

  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)

  if (dates.endDate < today) return 'past'
  if (dates.startDate > today) return 'upcoming'
  return 'ongoing'
}

export function formatEventDateLabel(event) {
  const dates = getConfirmedEventDates(event)
  if (dates) {
    const formatDate = (value, includeYear) => {
      const [year, month, day] = value.split('-').map(Number)
      const date = new Date(Date.UTC(year, month - 1, day))
      return new Intl.DateTimeFormat('en', {
        month: 'short',
        day: 'numeric',
        ...(includeYear ? { year: 'numeric' } : {}),
        timeZone: 'UTC',
      }).format(date)
    }

    if (dates.startDate === dates.endDate) return formatDate(dates.startDate, true)
    const [startYear, startMonth] = dates.startDate.split('-')
    const [endYear, endMonth] = dates.endDate.split('-')
    const rangeStart = formatDate(dates.startDate, startYear !== endYear)
    const rangeEnd = formatDate(dates.endDate, true)
    return startYear === endYear && startMonth === endMonth
      ? `${rangeStart.replace(`, ${startYear}`, '')} – ${rangeEnd}`
      : `${rangeStart} – ${rangeEnd}`
  }

  const season = event.seasonalPeriod || event.season || ''
  const monthIndexes = MONTHS.reduce((matches, month, index) => {
    if (new RegExp(`\\b${month}\\b`, 'i').test(season)) matches.push(index)
    return matches
  }, [])
  const uniqueMonths = [...new Set(monthIndexes)]
  if (uniqueMonths.length > 1) {
    return `${MONTH_ABBREVIATIONS[uniqueMonths[0]]} – ${MONTH_ABBREVIATIONS[uniqueMonths[uniqueMonths.length - 1]]}`
  }
  if (uniqueMonths.length === 1) return MONTH_ABBREVIATIONS[uniqueMonths[0]]
  return 'SEASONAL'
}

export function getEventDateBadge(event) {
  const dates = getConfirmedEventDates(event)
  if (dates) {
    const [startYear, startMonth, startDay] = dates.startDate.split('-')
    const [endYear, endMonth, endDay] = dates.endDate.split('-')
    const startMonthLabel = MONTH_ABBREVIATIONS[Number(startMonth) - 1]
    const endMonthLabel = MONTH_ABBREVIATIONS[Number(endMonth) - 1]

    if (dates.startDate === dates.endDate) {
      return { primary: startMonthLabel, secondary: startDay }
    }

    return {
      primary: `${startMonthLabel} ${startDay}`,
      secondary: startMonth === endMonth && startYear === endYear
        ? `${endDay} ${endMonthLabel}`
        : `${endMonthLabel} ${endDay}`,
    }
  }

  const label = formatEventDateLabel(event)
  const secondary = /annual/i.test(event.statusLabel || '') || event.eventStatus === 'annual'
    ? 'ANNUAL'
    : 'SEASONAL'
  return { primary: label, secondary }
}

export function getEventDateStatusLabel(event) {
  const group = getEventDateGroup(event)
  if (group === 'upcoming') return 'Upcoming · confirmed'
  if (group === 'ongoing') return 'Ongoing · confirmed'
  if (group === 'past') return 'Past event'
  if (event.eventStatus === 'annual' || /annual/i.test(event.statusLabel || '')) return 'Annual'
  return 'Seasonal'
}

const escapeIcsText = (value = '') => String(value)
  .replace(/\\/g, '\\\\')
  .replace(/\r?\n/g, '\\n')
  .replace(/,/g, '\\,')
  .replace(/;/g, '\\;')

const toIcsDate = (value) => value.replace(/-/g, '')

const addOneDay = (value) => {
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day + 1))
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, '0'),
    String(date.getUTCDate()).padStart(2, '0'),
  ].join('')
}

export function createEventCalendarFile(event) {
  const dates = getConfirmedEventDates(event)
  if (!dates) return null

  const timedEvent = /^\d{2}:\d{2}$/.test(event.startTime || '') &&
    /^\d{2}:\d{2}$/.test(event.endTime || '')
  const endDateExclusive = addOneDay(dates.endDate)
  const dtStart = timedEvent
    ? `DTSTART;TZID=Asia/Kolkata:${toIcsDate(dates.startDate)}T${event.startTime.replace(':', '')}00`
    : `DTSTART;VALUE=DATE:${toIcsDate(dates.startDate)}`
  const dtEnd = timedEvent
    ? `DTEND;TZID=Asia/Kolkata:${toIcsDate(dates.endDate)}T${event.endTime.replace(':', '')}00`
    : `DTEND;VALUE=DATE:${endDateExclusive}`
  const timezone = timedEvent
    ? [
        'BEGIN:VTIMEZONE',
        'TZID:Asia/Kolkata',
        'X-LIC-LOCATION:Asia/Kolkata',
        'BEGIN:STANDARD',
        'TZOFFSETFROM:+0530',
        'TZOFFSETTO:+0530',
        'TZNAME:IST',
        'DTSTART:19700101T000000',
        'END:STANDARD',
        'END:VTIMEZONE',
      ]
    : []

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MangaloreTravells//Events//EN',
    'CALSCALE:GREGORIAN',
    ...timezone,
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(event.slug || event.id)}@mangaluretravels.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
    dtStart,
    dtEnd,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.shortIntro || event.description)}`,
    `LOCATION:${escapeIcsText(event.venue || event.location)}`,
    ...(event.officialSourceUrl ? [`URL:${event.officialSourceUrl}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}
