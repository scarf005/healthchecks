class DateFormatter {
    constructor(tz) {
        this.yearFmt = null;
        this.dateYearFmt = null;
        this.timeFmt = null;
        this.timestampFmt = null;
        this.currentYear = null;
        if (tz) {
            this.setTimezone(tz);
        }
    }

    setTimezone(tz) {
        // 2025
        this.yearFmt = new Intl.DateTimeFormat("sv-SE", {
            year: "numeric",
            timeZone: tz
        });

        // 2025-01-15 (use "sv-SE" to get ISO 8601 dates)
        this.dateYearFmt = new Intl.DateTimeFormat("sv-SE", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            timeZone: tz
        });

        // 12:34
        this.timeFmt = new Intl.DateTimeFormat("sv-SE", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: tz
        });

        // 2025-01-15 12:34 EET
        this.timestampFmt = new Intl.DateTimeFormat("sv-SE", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            timeZoneName: "short",
            timeZone: tz
        });

        // Don't use getFullYear() because we want the year *in the specified timezone*
        this.currentYear = this.yearFmt.format();
    }

    // "12:34"
    formatTime(dt) {
        return this.timeFmt.format(dt);
    }

    // "01-15" or "2025-01-15"
    formatDate(dt, requireYear) {
        var date = this.dateYearFmt.format(dt);
        if (requireYear || this.yearFmt.format(dt) != this.currentYear) {
            return date;
        }

        return date.slice(5);
    }

    // "01-15 12:34" or "2025-01-15 12:34"
    formatDateTime(dt) {
        return this.formatDate(dt) + " " + this.formatTime(dt);
    }

    // "2025-01-15 12:34 EET"
    formatTimestamp(dt) {
        return this.timestampFmt.format(dt);
    }

}
