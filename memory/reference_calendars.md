---
name: reference-calendars
aliases: ["reference-calendars"]
description: Korn's Google Calendar IDs — which calendar each kind of event goes into; always create with notificationLevel NONE unless told otherwise
metadata:
  node_type: memory
  type: reference
---

Korn's calendars (as of 2026-07-02, all Asia/Bangkok unless noted):

- **Personal (default):** `kornkritrse@gmail.com` — only use when nothing else fits
- **Rubnong34x35** — ALL รับน้อง camp events go here: `bb274dc90e369ed88cc6e74fbc47d5421a4626e8a4b33915cac5ba9b1bfb12d0@group.calendar.google.com` (write access confirmed; shared — titles visible to the team)
- **Life** — personal non-camp stuff (created 2026-07-02): `54cd6e1449777b6887dd1131cb33f9a780c6050aaadaa10b8986cf8656e42373@group.calendar.google.com`
- **BBA 2026 TU102 Life & Aesthetics** — classroom calendar, read-only in practice, UTC
- **Holidays in Thailand** — Google-managed

**How to apply:** camp → Rubnong34x35, personal → Life, and always `notificationLevel: NONE` per his standing rule ([[feedback-confirm-before-sending]]). No create-calendar tool exists — he makes new calendars manually in the UI, then they show up in list_calendars.

⚠️ **All-day event gotcha (27 Sep 2026):** with `allDay: true`, give start/end as **UTC midnight** (`2027-01-17T00:00:00Z` → `2027-01-18T00:00:00Z`). A `+07:00` offset gets converted to UTC and lands the event **one day early**. It happened with the half marathon; fixed via update_event. Check the returned `start.date` every time.

**No emojis in event titles** (his call, 5 Dec 2026: "take the hoe ass emojis out"). Plain text titles only.

🎨 **Event colours on Life (his call, 9 Dec 2026):** Samneang = **Graphite (colorId 8)**, his "off-white" (Google has no white; Graphite is the closest neutral) · running (long runs, races) = **Tomato (colorId 11)**. Set colorId on every new event of those kinds.
