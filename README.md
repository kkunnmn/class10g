# Class 10G

A lightweight class hub for the timetable, attendance, seating plan, phone collection, activities, and cleaning rota. The interface is responsive and supports light and dark themes.

## Run locally

Open `index.html` in a modern browser. No build step or dependencies are required.

## Accounts and access

- The initial administrator account **Ms. Kim** uses `12340`.
- The initial student account **Jamie Park** uses `001`.

The demo starts with 43 student accounts and 5 administrator accounts. Each account has its own unique sign-in code; other starter codes are generated when the app is first opened and can be viewed or edited by an administrator on **Manage class**. Student phone numbers start blank because no real numbers were provided.

Administrators can manage accounts, class details, announcements, individual access codes, attendance by date, phone collection by date, timetable lessons, seating, activities, and cleaning schedules. Attendance supports Present, Late, Absent, Sick, and Excused through June 20, 2027; check-in times and timetable start times can be typed manually in 24-hour format. Administrators can download monthly and overall attendance totals as a PDF. The seating plan has 3 columns of 9 desks, with 2 seats per desk.

Use **Manage class → Customize interface** to edit each page's navigation name, icon, heading, description, section visibility, and section order. The same editor customizes login copy, sidebar and footer text, navigation grouping/order, and the accent color. Existing page data (students, schedules, seating, activities, and cleaning tasks) remains editable through its page controls. Students see saved changes immediately in open same-origin tabs; student accounts cannot customize the interface.

Students have read-only access. Changes save in the browser and are shared with other open tabs on the same origin. The interface opens in Mongolian; use the EN/MN button to switch between Mongolian and English.

## Data and production use

This is a front-end demonstration. Class data, language, and theme preference are stored in the current browser using `localStorage`; data is not shared across devices. The access codes and role checks are client-side only and are **not suitable for real accounts or sensitive student information**. A production deployment needs a trusted authentication service, server-enforced role permissions, and a secure shared database.
