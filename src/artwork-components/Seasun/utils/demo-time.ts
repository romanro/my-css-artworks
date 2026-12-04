const dayMilliseconds = 24 * 60 * 60 * 1000;
const pad = (value: number) => String(value).padStart(2, '0');

export function formatDemoDay(date: Date): string {
    return `${String(date.getFullYear()).padStart(4, '0')}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function formatDemoTime(date: Date): string {
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function changeDemoDay(date: Date, value: string): Date {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return date;
    const [year, month, day] = value.split('-').map(Number);
    const next = new Date(date);
    next.setFullYear(year, month - 1, day);
    if (next.getFullYear() !== year || next.getMonth() !== month - 1 || next.getDate() !== day) return date;
    return next;
}

export function changeDemoTime(date: Date, minutes: number): Date {
    if (!Number.isFinite(minutes) || minutes < 0 || minutes >= 1440) return date;
    const next = new Date(date);
    next.setHours(Math.floor(minutes / 60), Math.floor(minutes % 60), 0, 0);
    return next;
}

export function advanceDemoDate(start: Date, elapsedMilliseconds: number): Date {
    const startMilliseconds = ((start.getHours() * 60 + start.getMinutes()) * 60 + start.getSeconds()) * 1000 + start.getMilliseconds();
    // A full local-clock day repeats every 60 real seconds, retaining the selected calendar day.
    const milliseconds = (startMilliseconds + Math.max(0, elapsedMilliseconds) * 1440) % dayMilliseconds;
    const next = new Date(start);
    next.setHours(0, 0, 0, milliseconds);
    return next;
}
