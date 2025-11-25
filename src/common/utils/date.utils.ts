import { WeekDay } from "src/pricings/enums/week-day.enum";

export class DateUtils {
    static getWeekDayFromDate(date: Date): WeekDay {
        const weekDays = [
            WeekDay.Sunday,
            WeekDay.Monday,
            WeekDay.Tuesday,
            WeekDay.Wednesday,
            WeekDay.Thursday,
            WeekDay.Friday,
            WeekDay.Saturday
        ];
        return weekDays[date.getDay()];
    }
}