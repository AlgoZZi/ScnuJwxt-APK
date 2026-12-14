<div align="center">

<h1>SCNU Academic Assistant · ScnuJwxt</h1>

<p><strong>SCNU academics &amp; Liru Cloud, thoughtfully crafted for mobile</strong></p>

<p>
  <a href="README.md">简体中文</a> &nbsp;·&nbsp; <strong>English</strong>
</p>

<p>
  <a href="https://github.com/AlgoZZi/ScnuJwxt-APK/releases/latest">
    <img src="https://img.shields.io/badge/Version-v3.5-2563EB?style=flat-square" alt="Version v3.5">
  </a>
  <img src="https://img.shields.io/badge/Android-7.0%2B-0EA5E9?style=flat-square" alt="Android 7.0+">
  <img src="https://img.shields.io/badge/SCNU-Unofficial-64748B?style=flat-square" alt="SCNU Unofficial">
  <img src="https://img.shields.io/badge/Distribution-APK%20Only-475569?style=flat-square" alt="APK Only">
</p>

<h3>
  <a href="https://algozzi.github.io/ScnuJwxt-APK/en.html">🌐 Visit the Official Website · Features &amp; Screenshots →</a>
</h3>

<p>
  <a href="https://github.com/AlgoZZi/ScnuJwxt-APK/releases">
    <img src="https://img.shields.io/badge/GitHub%20Releases-Download%20v3.5%20APK-2563EB?style=for-the-badge" alt="Download v3.5 APK">
  </a>
</p>

<p>
  <sub>
    <a href="#preview">Preview</a> &nbsp;·&nbsp;
    <a href="#highlights">Highlights</a> &nbsp;·&nbsp;
    <a href="#features">Features</a> &nbsp;·&nbsp;
    <a href="#navigation-map">Navigation</a> &nbsp;·&nbsp;
    <a href="#getting-started">Getting Started</a> &nbsp;·&nbsp;
    <a href="#privacy--disclaimer">Privacy &amp; Disclaimer</a>
  </sub>
</p>

</div>

---

**SCNU Academic Assistant** is an **unofficial** Android companion app built for **current students of South China Normal University (SCNU)**. It brings class schedules, grades, exams, course selection, academic progress, electronic certificates, and the **Liru Cloud (Moodle) task list** together in a clean, fast mobile experience.

> [!NOTE]
> This repository distributes official **APK releases only**; source code is not publicly available. Simply head to [Releases](https://github.com/AlgoZZi/ScnuJwxt-APK/releases) to download and install.

---

## Preview

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/overview.webp" alt="Schedule, Custom Color Palettes, and Profile" width="100%">
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/grades-exams.webp" alt="Grades, Electronic Certificates, and Exams" width="100%">
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/academic.webp" alt="Academic Progress, Curriculum Plan, and Course Selection" width="100%">
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/campus.webp" alt="Notices, Files, Messages, Calendar, and AI Assistant" width="100%">
    </td>
  </tr>
</table>

---

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>📅 Weekly Schedule &amp; Calendar</strong><br>
      Opens straight to the current week with smooth horizontal swiping; local-cache-first loading with auto-sync on term switch, customizable color palettes, semester start dates, bell schedules, and PDF export.
    </td>
    <td width="50%" valign="top">
      <strong>📱 Widgets &amp; Class Reminders</strong><br>
      Includes 2×2, 2×4, and 4×4 schedule widgets with custom backgrounds, blur, opacity, and light/dark modes, plus automatic reminders 1–180 minutes before class.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>🎨 Themes, Splash Covers &amp; Local Avatar</strong> <code>v3.5 NEW</code><br>
      Switch between Clear Sky Blue, Solarized Light, Dark, and Follow System with matching calligraphic splash covers and dark timetable cards; tap your avatar to crop and customize locally per student ID.
    </td>
    <td width="50%" valign="top">
      <strong>🎯 Course Search, Filters &amp; Grab Tools</strong><br>
      Server-side keyword search and multi-criteria filtering during enrollment windows, optional double-confirmation protection, and filtered-out course details afterward.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>📊 Grades &amp; Certificates</strong><br>
      Review current, past, and second-type course grades with detailed weightings. Apply for, preview, and download official electronic transcripts and certificates in PDF format.
    </td>
    <td width="50%" valign="top">
      <strong>📝 Liru Cloud Task List</strong><br>
      Track assignments, quizzes, forums, and workshops across Active, All, and Overdue filters. Instant local cache with progressive background syncing.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>🎓 Academic Progress &amp; Evaluation</strong><br>
      Track GPA, earned credits, and full curriculum requirements. Complete teaching evaluations item by item or apply Strongly Agree in one tap, with draft saving and history viewing.
    </td>
    <td width="50%" valign="top">
      <strong>✨ Streaming AI Assistant</strong><br>
      Multi-session AI chat with live streaming, stop/regenerate controls, and native rendering for tables, code, and LaTeX math—kept purely local on your device.
    </td>
  </tr>
</table>

---

## Features

### 📚 Daily Study: Schedule · Exams · Liru Cloud Task List

**1. Class Schedule**
- Weekly timetable that jumps straight to the current week and supports swipe navigation
- Local-cache-first display (supports offline viewing, auto-sync when switching terms, and isolated temporary term previews)
- Tap any course to inspect instructor, classroom, periods, campus, credits, and more
- Customize semester start date, total weeks, class period times, and card color palettes (automatically adapts to muted dark cards with accent bars in dark mode)
- Export your schedule to PDF and browse the official academic calendar

**2. Exam Arrangements**
- View exam schedules for current and previous semesters with dates, venues, and seat numbers
- Built-in countdowns and spreadsheet export for exam lists

**3. Liru Cloud (Moodle) Task List**
- Accessible from the second group of the Schedule menu, covering assignments, quizzes, forums, workshops, and more
- Filter by Active, All, or Overdue with clear distinctions between open time, close time, and due time
- Tap any task to read and copy its full description, with an explicit notice when none is provided
- Authenticates separately using credentials saved in Profile; runs only when the task page needs a refresh and never slows down academic-system sign-in
- Displays locally cached tasks first and auto-refreshes when uncached or older than 10 minutes; retains existing cache if a refresh fails
- Read-only by design: submitting assignments, taking quizzes, marking tasks complete, and opening external browser links are not supported

> **Note:** The task list may not cover every assignment across all courses, and time-based status does not reflect actual submission status. Please allow extra time when Liru Cloud responds slowly, and always rely on the official platform.

### 🏅 Grades & Academics: Grades · Electronic Certificates · Academic Progress

**4. Grades**
- Browse current and historical semester grades alongside second-type course records
- Inspect coursework, final exam, and overall score breakdowns with weightings
- Export grade tables with one tap

**5. Electronic Certificates**
- Request official electronic transcripts and academic certificates
- Configure date ranges and language options, then preview and download PDFs locally

**6. Academic Progress**
- Track GPA, course counts, and credit completion progress
- Explore your curriculum plan by category with grades, semesters, hours, and completion status

### 🗂️ Enrollment & Evaluation: Course Selection · Filtered Results · Student Evaluation

**7. Course Selection**
- Browse open courses, details, and remaining seats during enrollment periods
- Server-side keyword search and multi-criteria advanced filters to locate target sections quickly
- Select courses, view enrolled courses, and optionally require confirmation before submitting (authorized accounts can manage favorites and scheduled grabbing)

**8. Filtered Course Results**
- View courses filtered out after selection rounds conclude
- Tap any entry for instructor, section, time, and classroom details, and pull to refresh

**9. Student Evaluation**
- See counts of unevaluated, saved, and submitted courses at a glance
- Rate items individually or fill Strongly Agree all at once, add comments, save drafts, submit, and review past submissions

### 💬 Campus & Experience: Notices / Files / Messages · AI Assistant · Profile

**10. Notices, Files & Messages**
- Read academic notices, files, and inbox messages with unread/read separation
- Open full details and download attached files

**11. AI Assistant**
- Real-time streaming replies with stop, regenerate, and failed-message retry controls
- Create, switch, rename, and delete multiple conversations while keeping unsent drafts intact; long-press to copy
- Clean rendering for Markdown tables, code blocks, and mathematical formulas

**12. Home Screen Widgets & Pre-Class Reminders**
- Three widget layouts (`2×2 Current/Next`, `2×4 Upcoming`, `4×4 Timeline`) with one-tap pinning
- Independent widget customization for solid colors or custom images, opacity, blur, Light/Dark/System theme mode, and showing tomorrow's schedule after today's classes end
- Pre-class reminder notifications with 5 / 10 / 15 / 30 min presets or custom lead times (1–180 min)

**13. Profile (My)**
- View your name, student ID, college, major, and class, and tap your avatar to customize it (pick from gallery, crop freely, view full screen, or reset to default; stored locally per student ID and never uploaded)
- Manage saved credentials and sessions, and switch between **Clear Sky Blue**, **Solarized Light**, and **Dark** themes with **Follow System** support and matching calligraphic splash covers
- Quick access to announcements (with offline cache preservation), categorized help, feedback, SHA-256 verified in-app updates over HTTPS, cache clearing, and about

---

## Navigation Map

The bottom navigation bar provides **5 primary tabs**, with secondary tools organized inside each tab's menu:

| Bottom Tab | Primary View | Menu / Quick Tools |
| :--- | :--- | :--- |
| **Schedule** | Weekly timetable, week switcher, course details | Schedule settings, PDF export, academic calendar, academic progress, Liru Cloud tasks, notices, files, messages, student evaluation, filtered results |
| **Grades** | Semester grades, score details, table export | Second-type course grades, electronic certificates |
| **Exams** | Exam timetable, seat numbers, countdowns, export | — |
| **Courses** | Course catalog, search &amp; filters, enrollment view | Preferences, favorite courses, scheduled enrollment, instructions |
| **Profile (My)** | Student profile, custom local avatar &amp; login status | Announcements, help, feedback, AI assistant, themes (Clear Sky Blue / Solarized Light / Dark &amp; Follow System), widgets &amp; reminders, cache, about |

> [!TIP]
> **Full-screen image viewer**: Images in the academic calendar, announcements, feedback, and certificates support double-tap or pinch-to-zoom; tap the image or dark backdrop to dismiss.

---

## Getting Started

### Requirements
- **OS**: Android 7.0 or later
- **Network**: Active internet connection for login, queries, and exports

### Installation
1. Open the **[Releases page](https://github.com/AlgoZZi/ScnuJwxt-APK/releases)** and download the latest APK (or pick an earlier tag for historical versions).
2. Open the APK on your Android device and follow the system installer prompts.
3. If Android displays an unknown-source warning, verify the file came directly from this repository's official Releases page and that your device meets the minimum OS version.

### First-Time Checklist
- **Verify schedule settings**: Check the semester start date, current term, total weeks, and your campus class period timings on first launch.
- **Keep credentials safe**: Make sure your student ID and password are accurate, save login state only on trusted devices, and sign in again after changing your password.
- **Exports &amp; downloads**: Ensure stable connectivity and sufficient free storage when saving PDFs or spreadsheets.

---

## Privacy & Disclaimer

| Area | Policy |
| :--- | :--- |
| **Local Storage** | Credentials and sessions saved in Personal Account, custom avatars (isolated per student ID), AI chat history, and local schedule caches stay strictly on your device and are never uploaded to the developer's server. Save credentials only on devices you trust. |
| **Direct Connection &amp; Companion Scope** | All core academic features—sign-in, schedules, grades, exams, course enrollment, certificates, and Liru Cloud—**communicate directly between your phone and SCNU's official systems without passing through any third-party server**. The companion service uses HTTPS / WSS encryption solely for delivering SHA-256 verified app updates, announcements, feedback, and anti-abuse tokens—never collecting passwords, schedules, or grades. |
| **Official Data Sources** | Schedules, grades, and exam data come from SCNU's official academic system; task lists come from Liru Cloud. Local caches may lag behind live updates—refresh or re-authenticate when needed. |

> [!IMPORTANT]
> **Disclaimer**: This is an unofficial convenience tool and carries no official university service responsibilities. Do not rely on in-app data as your sole reference for exams, course selection, or assignment submissions—always verify against SCNU's official platforms. While the developer strives to address issues caused by system updates, API changes, network conditions, or data delays, no guarantees are made. Please use this app in compliance with university regulations.

---

## Version & Feedback

| App Name | Current Version | Planned Maintenance | Feedback Channel |
| :--- | :---: | :---: | :--- |
| **SCNU Academic Assistant** | **`v3.5`** | Tentatively 1 year | In-app **Profile (My) → Feedback** |

<sub>Confirm your installed version via the in-app <strong>About</strong> screen or GitHub <a href="https://github.com/AlgoZZi/ScnuJwxt-APK/releases">Releases</a>. Each release note lists version number, highlights, bug fixes, known limitations, release date, and APK filename.</sub>

---

<div align="center">

<a href="https://algozzi.github.io/ScnuJwxt-APK/en.html">
  <img src="docs/assets/app-icon-rounded.png" alt="SCNU Academic Assistant App Icon" width="96" height="96">
</a>

### Acknowledgments

Thank you to every student who tested, used, and shared feedback on this project.<br>
May **SCNU Academic Assistant** make every semester at SCNU a little smoother.

<br>

<sub><a href="#scnu-academic-assistant--scnujwxt">↑ Back to Top</a></sub>

</div>
