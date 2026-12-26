const MONTH_DAY_FORMATTER = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	timeZone: 'UTC',
});

const NUMBER_FORMATTER = new Intl.NumberFormat('en-US');

/**
 * Formats a calendar day as a short month-day label.
 *
 * @param year - Four-digit year.
 * @param month - Month number from 1 to 12.
 * @param day - Day of month.
 * @returns Label such as "Dec 21".
 */
export function formatMonthDayLabel(year: number, month: number, day: number): string {
	return MONTH_DAY_FORMATTER.format(new Date(Date.UTC(year, month - 1, day)));
}

/**
 * Formats a numeric count with thousands separators.
 *
 * @param value - Number to format.
 * @returns Localized integer string.
 */
export function formatCount(value: number): string {
	return NUMBER_FORMATTER.format(value);
}
