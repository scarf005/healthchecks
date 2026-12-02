class DateFormatter {
    constructor(tz) {
        this.yearFmt = null;
        this.dateFmt = null;
        this.dateYearFmt = null;
        this.timeFmt = null;
        this.timestampFmt = null;
        this.currentYear = null;
        // The "Date Format" setting on the Appearance page, see base.html
        this.iso = document.body.dataset.dateFormat == "iso";
        if (tz) {
            this.setTimezone(tz);
        }
    }

    setTimezone(tz) {
        if (this.iso) {
            this.setIsoTimezone(tz);
            return;
        }

        // 2025
        this.yearFmt = new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            timeZone: tz
        });

        // Jan 15
        this.dateFmt = new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
            timeZone: tz
        });

        // Jan 15, 2025
        this.dateYearFmt = new Intl.DateTimeFormat("en-US", {
            dateStyle: "medium",
            timeZone: tz
        });

        // 12:34
        this.timeFmt = new Intl.DateTimeFormat("en-GB", {
            timeStyle: "short",
            timeZone: tz
        });

        // Wed, 15 Jan 2025, 12:34 EET
        this.timestampFmt = new Intl.DateTimeFormat("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "numeric",
            timeZoneName: "short",
            timeZone: tz
        });

        // Don't use getFullYear() because we want the year *in the specified timezone*
        this.currentYear = this.yearFmt.format();
    }

    setIsoTimezone(tz) {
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

        this.currentYear = this.yearFmt.format();
    }

    // "12:34"
    formatTime(dt) {
        return this.timeFmt.format(dt);
    }

    // "Jan 15" or "Jan 15, 2025" ("01-15" or "2025-01-15" in ISO format)
    formatDate(dt, requireYear) {
        if (this.iso) {
            var date = this.dateYearFmt.format(dt);
            return requireYear || this.yearFmt.format(dt) != this.currentYear ? date : date.slice(5);
        }

        if (requireYear || this.yearFmt.format(dt) != this.currentYear) {
            return this.dateYearFmt.format(dt);
        }

        return this.dateFmt.format(dt);
    }

    // "Jan 15, 12:34" or "Jan 15, 2025, 12:34" ("2025-01-15 12:34" in ISO format)
    formatDateTime(dt) {
        return this.formatDate(dt) + (this.iso ? " " : ", ") + this.formatTime(dt);
    }

    // "Wed, 15 Jan 2025, 12:34 EET" ("2025-01-15 12:34 EET" in ISO format)
    formatTimestamp(dt) {
        return this.timestampFmt.format(dt);
    }

}
