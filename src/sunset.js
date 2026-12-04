// Shutdown moment. Keep the UTC offset (-05:00 = US Eastern in winter, -04:00 in summer).
export const SHUTDOWN_AT = new Date('2027-01-31T23:59:00-05:00')

// Text shown to visitors
export const SHUTDOWN_LABEL = 'January 31, 2027'

export const hasShutDown = () => Date.now() >= SHUTDOWN_AT.getTime()
