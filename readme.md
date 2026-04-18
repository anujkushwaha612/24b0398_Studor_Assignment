# Activity Logger

A minimal web application to log and filter student activities.

## How to run it locally

1. Clone the repository.
2. Open the folder and double-click `index.html` to open it browser.

### Tech Stack

- **HTML** - Structure of the web page
- **JavaScript** - Logic of the web page

## What I built
I built a single-page application using vanilla JavaScript and HTML to log and filter student activities.

## Features

- **Activity Submission**: Add new activities with name, category, and date.
- **Persistence**: Uses `localStorage` so data survives page reloads.
- **Filtering**: Filter activities by category instantly.
- **Performance**: Uses `DocumentFragment` to minimize DOM writes during list updates.

## What I'd add or change with another hour
* **Date Validation:** Add custom JS logic to prevent users from logging activities with future dates.
* **UI/UX Polish:** Add basic CSS
* **Backend Migration for Data Integrity:** Currently, data is stored in the browser's `localStorage`. This means any user can open their browser's Developer Tools and manually alter, delete, or corrupt the activity data. I would move to a proper backend (e.g., Node.js/Express) with a database to ensure secure data validation and integrity.