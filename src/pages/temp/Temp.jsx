import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
    formatCentralClock,
    formatCountPerHour,
    formatElapsedSinceNine,
    formatHoursTracked,
    formatTimeAdjustment,
    msSinceNineAmCentral,
} from './centralTime';

const buttonClass = 'btn btn-outline border-cyan-200/25 border-2 text-cyan-100';
const HALF_HOUR_MS = 30 * 60 * 1000;

function parseCount(text) {
    if (!/^-?\d+$/.test(text)) return 0;
    const value = Number(text);
    return Number.isSafeInteger(value) ? value : 0;
}

export default function Temp() {
    const [countText, setCountText] = useState('0');
    const [now, setNow] = useState(() => new Date());
    const [offsetMs, setOffsetMs] = useState(0);
    const [mode, setMode] = useState('nine-am');
    const [running, setRunning] = useState(true);
    const [frozenAt, setFrozenAt] = useState(null);
    const [sessionElapsedMs, setSessionElapsedMs] = useState(0);
    const [segmentStartMs, setSegmentStartMs] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const count = parseCount(countText);
    const clock = frozenAt ?? now;
    const liveSessionMs = running ? now.getTime() - segmentStartMs : 0;
    const baseMs = mode === 'nine-am'
        ? msSinceNineAmCentral(clock)
        : sessionElapsedMs + liveSessionMs;
    const trackedMs = Math.max(0, baseMs + offsetMs);
    const trackedHours = trackedMs / 3_600_000;
    const perHour = formatCountPerHour(count, trackedHours);
    const adjustmentLabel = formatTimeAdjustment(offsetMs);
    const idle = mode === 'session' && !running && sessionElapsedMs === 0;
    const trackedCaption = adjustmentLabel
        ?? (mode === 'nine-am'
            ? 'Since 9:00 AM Central'
            : (idle ? 'Not started' : 'Current session'));

    const adjustTrackedTime = (direction) => {
        setOffsetMs((current) => {
            const next = current + direction * HALF_HOUR_MS;
            if (baseMs + next < 0) return -baseMs;
            return next;
        });
    };

    const setCount = (next) => {
        if (!Number.isSafeInteger(next)) return;
        setCountText(String(next));
    };

    const onCountChange = (event) => {
        const text = event.target.value;
        if (!/^-?\d*$/.test(text)) return;
        if (/^-?\d+$/.test(text) && !Number.isSafeInteger(Number(text))) return;
        setCountText(text);
    };

    const start = () => {
        if (running) return;

        const startedAt = new Date();
        setFrozenAt(null);
        setSegmentStartMs(startedAt.getTime());
        setNow(startedAt);
        setRunning(true);
    };

    const pause = () => {
        if (!running) return;

        const stoppedAt = new Date();
        if (mode === 'session') {
            setSessionElapsedMs((elapsed) => elapsed + (stoppedAt.getTime() - segmentStartMs));
        }
        setFrozenAt(stoppedAt);
        setNow(stoppedAt);
        setRunning(false);
    };

    const reset = () => {
        const resetAt = new Date();
        setCountText('0');
        setOffsetMs(0);
        setMode('session');
        setRunning(false);
        setFrozenAt(null);
        setSessionElapsedMs(0);
        setSegmentStartMs(resetAt.getTime());
        setNow(resetAt);
    };

    return (
        <>
            <Helmet>
                <title>Temp | Christian Waters</title>
                <meta name="robots" content="noindex" />
            </Helmet>

            <div className="flex flex-1 flex-col items-center justify-center w-full px-4 py-16">
                <div className="flex flex-col items-center w-full max-w-md text-neutral-content/85">
                    <p className="ubuntu-regular text-sm uppercase tracking-[0.2em] text-neutral-content/50">
                        Count
                    </p>

                    <div className="mt-6 flex items-center gap-6">
                        <button
                            type="button"
                            className={`${buttonClass} btn-lg btn-square text-2xl`}
                            onClick={() => setCount(count - 1)}
                            aria-label="Decrement"
                        >
                            −
                        </button>
                        <div className="border-b-2 border-neutral-content/25 focus-within:border-cyan-200/70">
                            <input
                                type="text"
                                inputMode="numeric"
                                aria-label="Count"
                                value={countText}
                                onChange={onCountChange}
                                onBlur={() => setCountText(String(count))}
                                style={{ width: `${Math.max(countText.length, 1) * 0.8}em` }}
                                className="mx-3 my-1 block bg-transparent p-0 text-center text-6xl leading-none ubuntu-bold tabular-nums text-neutral-content/85 outline-none border-0"
                            />
                        </div>
                        <button
                            type="button"
                            className={`${buttonClass} btn-lg btn-square text-2xl`}
                            onClick={() => setCount(count + 1)}
                            aria-label="Increment"
                        >
                            +
                        </button>
                    </div>

                    <p className="mt-12 text-4xl ubuntu-medium tabular-nums">
                        {perHour}
                        <span className="ml-3 text-lg text-neutral-content/60">per hour</span>
                    </p>
                    <div className="mt-10 flex flex-col items-center">
                        <p className="ubuntu-regular text-sm uppercase tracking-[0.2em] text-neutral-content/50">
                            Hours tracked
                        </p>

                        <div className="mt-6 flex items-center gap-4 sm:gap-6">
                            <button
                                type="button"
                                className={`${buttonClass} btn-lg btn-square text-2xl`}
                                onClick={() => adjustTrackedTime(-1)}
                                disabled={trackedMs <= 0}
                                aria-label="Remove 30 minutes"
                            >
                                −
                            </button>
                            <p className="min-w-[7ch] text-center text-4xl ubuntu-bold tabular-nums">
                                {formatElapsedSinceNine(trackedHours)}
                            </p>
                            <button
                                type="button"
                                className={`${buttonClass} btn-lg btn-square text-2xl`}
                                onClick={() => adjustTrackedTime(1)}
                                aria-label="Add 30 minutes"
                            >
                                +
                            </button>
                        </div>

                        <p className="mt-4 text-2xl ubuntu-medium tabular-nums">
                            {formatHoursTracked(trackedHours)}
                            <span className="ml-2 text-base text-neutral-content/60">hours tracked</span>
                        </p>
                        <p className="mt-1 text-sm text-neutral-content/50">
                            {trackedCaption}
                        </p>
                    </div>

                    <div className="mt-10 flex flex-col items-center gap-4">
                        <p className="text-xl ubuntu-regular tabular-nums">
                            {formatCentralClock(clock)}
                            {!running && !idle ? (
                                <span className="ml-3 text-sm uppercase tracking-wider text-cyan-200">
                                    Paused
                                </span>
                            ) : null}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <button
                                type="button"
                                className={buttonClass}
                                onClick={start}
                                disabled={running}
                            >
                                Start
                            </button>
                            <button
                                type="button"
                                className={buttonClass}
                                onClick={pause}
                                disabled={!running}
                            >
                                Pause clock
                            </button>
                            <button type="button" className={buttonClass} onClick={reset}>
                                Reset
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
