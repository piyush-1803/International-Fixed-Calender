export const IFC_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'Sol',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

export type IFCDateType = 'standard' | 'leap_day' | 'year_day';

export interface IFCDate {
  year: number;
  type: IFCDateType;
  month: number; // 0 to 12
  monthName: string;
  day: number; // 1 to 28, or 29 for leap/year day
  dayOfWeek: string;
}

export const isGregorianLeapYear = (year: number): boolean => {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
};

export const getDayOfYear = (date: Date): number => {
  const isLeap = isGregorianLeapYear(date.getFullYear());
  const monthOffsets = isLeap
    ? [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335]
    : [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  return monthOffsets[date.getMonth()] + date.getDate();
};

export const convertGregorianToIFC = (date: Date, weekStart: 'Sunday' | 'Monday' = 'Sunday'): IFCDate => {
  const year = date.getFullYear();
  const doy = getDayOfYear(date);
  const isLeap = isGregorianLeapYear(year);

  const weekdays = weekStart === 'Sunday'
    ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  if (isLeap) {
    if (doy === 169) {
      return {
        year,
        type: 'leap_day',
        month: 5, // Placed after June (index 5)
        monthName: 'June (Intercalary)',
        day: 29,
        dayOfWeek: 'Leap Day'
      };
    } else if (doy === 366) {
      return {
        year,
        type: 'year_day',
        month: 12, // Placed after December (index 12)
        monthName: 'December (Intercalary)',
        day: 29,
        dayOfWeek: 'Year Day'
      };
    } else {
      // Standard days
      const adjustedDoy = doy < 169 ? doy : doy - 1;
      const d = adjustedDoy - 1; // 0-indexed day
      const month = Math.floor(d / 28);
      const day = (d % 28) + 1;
      const dayOfWeek = weekdays[(day - 1) % 7];
      return {
        year,
        type: 'standard',
        month,
        monthName: IFC_MONTHS[month],
        day,
        dayOfWeek
      };
    }
  } else {
    // Common year
    if (doy === 365) {
      return {
        year,
        type: 'year_day',
        month: 12, // Placed after December (index 12)
        monthName: 'December (Intercalary)',
        day: 29,
        dayOfWeek: 'Year Day'
      };
    } else {
      const d = doy - 1; // 0-indexed day
      const month = Math.floor(d / 28);
      const day = (d % 28) + 1;
      const dayOfWeek = weekdays[(day - 1) % 7];
      return {
        year,
        type: 'standard',
        month,
        monthName: IFC_MONTHS[month],
        day,
        dayOfWeek
      };
    }
  }
};

export const convertIFCToGregorian = (
  year: number,
  ifcDate: { type: IFCDateType; month: number; day: number }
): Date => {
  const isLeap = isGregorianLeapYear(year);
  let doy = 0;

  if (ifcDate.type === 'leap_day') {
    if (!isLeap) {
      throw new Error(`Year ${year} is not a leap year, cannot have a Leap Day.`);
    }
    doy = 169;
  } else if (ifcDate.type === 'year_day') {
    doy = isLeap ? 366 : 365;
  } else {
    // Standard day
    const m = ifcDate.month;
    const dom = ifcDate.day;
    if (m < 0 || m > 12 || dom < 1 || dom > 28) {
      throw new Error(`Invalid IFC date: Month ${m}, Day ${dom}`);
    }
    const d = m * 28 + (dom - 1);
    if (isLeap && m >= 6) {
      doy = d + 2; // Shift by 2 (1 for 0-indexing, 1 for Leap Day)
    } else {
      doy = d + 1; // Shift by 1 for 0-indexing
    }
  }

  const monthLengths = isLeap
    ? [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    : [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  let remainingDays = doy;
  let gMonth = 0;
  while (gMonth < 12 && remainingDays > monthLengths[gMonth]) {
    remainingDays -= monthLengths[gMonth];
    gMonth++;
  }

  return new Date(year, gMonth, remainingDays);
};

// Formatter for display
export const formatIFCDateString = (ifc: IFCDate): string => {
  if (ifc.type === 'leap_day') {
    return `Leap Day, ${ifc.year}`;
  }
  if (ifc.type === 'year_day') {
    return `Year Day, ${ifc.year}`;
  }
  return `${ifc.monthName} ${ifc.day}, ${ifc.year} (${ifc.dayOfWeek})`;
};

// Gets the list of weekdays depending on start toggle
export const getWeekdays = (weekStart: 'Sunday' | 'Monday'): string[] => {
  return weekStart === 'Sunday'
    ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
};
