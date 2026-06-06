import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)

const BE_DATE_FORMAT = 'DD/MM/YYYY HH.mm.ss'
const FE_DATE_FORMAT = 'DD MMM YYYY, HH:mm'

export const formatDateTime = (value: Date | string): string => {
  const nativeDate = new Date(value)

  if (!Number.isNaN(nativeDate.getTime())) {
    return dayjs(nativeDate).format(FE_DATE_FORMAT)
  }

  const parsedDefault = dayjs(value)

  if (parsedDefault.isValid()) {
    return parsedDefault.format(FE_DATE_FORMAT)
  }

  if (typeof value === 'string') {
    const parsedCustom = dayjs(value, BE_DATE_FORMAT, true)

    if (parsedCustom.isValid()) {
      return parsedCustom.format(FE_DATE_FORMAT)
    }
  }

  return '-'
}

export const getFirstCapital = (value: string): string => {
  return value.charAt(0).toUpperCase()
}
