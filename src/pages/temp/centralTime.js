const CENTRAL_TIME_ZONE = 'America/Chicago';
const NINE_AM_HOUR = 9;

function wallClockParts(date, timeZone) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
    }).formatToParts(date);

    const value = (type) => Number(parts.find((part) => part.type === type)?.value);

    let year = value('year');
    let month = value('month');
    let day = value('day');
    let hour = value('hour');
    const minute = value('minute');
    const second = value('second');

    // Some engines report midnight as hour 24 on the previous calendar day.
    if (hour === 24) {
        hour = 0;
        const next = new Date(Date.UTC(year, month - 1, day));
        next.setUTCDate(next.getUTCDate() + 1);
        year = next.getUTCFullYear();
        month = next.getUTCMonth() + 1;
        day = next.getUTCDate();
    }

    return { year, month, day, hour, minute, second };
}

function zonedTimeToUtcMs(year, month, day, hour, minute, second, timeZone) {
    const desired = Date.UTC(year, month - 1, day, hour, minute, second);
    let utc = desired;

    for (let pass = 0; pass < 2; pass += 1) {
        const shown = wallClockParts(new Date(utc), timeZone);
        const shownAsUtc = Date.UTC(
            shown.year,
            shown.month - 1,
            shown.day,
            shown.hour,
            shown.minute,
            shown.second,
        );
        utc -= shownAsUtc - desired;
    }

    return utc;
}

export function msSinceNineAmCentral(date) {
    const parts = wallClockParts(date, CENTRAL_TIME_ZONE);
    const nineAmUtc = zonedTimeToUtcMs(
        parts.year,
        parts.month,
        parts.day,
        NINE_AM_HOUR,
        0,
        0,
        CENTRAL_TIME_ZONE,
    );

    return date.getTime() - nineAmUtc;
}

export function hoursSinceNineAmCentral(date) {
    return msSinceNineAmCentral(date) / 3_600_000;
}

export function formatCentralClock(date) {
    return new Intl.DateTimeFormat('en-US', {
        timeZone: CENTRAL_TIME_ZONE,
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZoneName: 'short',
    }).format(date);
}

export function formatElapsedSinceNine(hours) {
    if (!Number.isFinite(hours) || hours <= 0) {
        return '0:00:00';
    }

    const totalSeconds = Math.floor(hours * 3600);
    const wholeHours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${wholeHours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatHoursTracked(hours) {
    const safe = Number.isFinite(hours) && hours > 0 ? hours : 0;

    return safe.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

export function formatTimeAdjustment(offsetMs) {
    const minutesTotal = Math.round(Math.abs(offsetMs) / 60_000);
    if (minutesTotal === 0) return null;

    const hours = Math.floor(minutesTotal / 60);
    const minutes = minutesTotal % 60;
    const parts = [];

    if (hours) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
    if (minutes) parts.push(`${minutes} min`);

    const amount = parts.join(' ');
    return offsetMs < 0 ? `${amount} removed` : `${amount} added`;
}

export function formatCountPerHour(count, hours) {
    if (!Number.isFinite(hours) || hours <= 0) {
        return '—';
    }

    return (count / hours).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}
