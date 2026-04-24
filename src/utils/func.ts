import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)

const BE_DATE_FORMAT = 'DD/MM/YYYY HH.mm.ss'

export const formatDateTime = (value: Date | string): string => {
  return dayjs(value, BE_DATE_FORMAT).format('DD MMM YYYY, HH:mm')
}

export const getFirstCapital = (value: string): string => {
  return value.charAt(0).toUpperCase()
}
