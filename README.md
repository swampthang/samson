# Samson Society Meeting Scheduler

![Samson Society Logo](images/samson-society-logo-small.png)

A simple web application for creating annual meeting schedules for The Samson Society.

## Features

- **Annual Schedule Generation**: Automatically generates a full year's meeting schedule starting from the first Monday of the selected year
- **Rotating Venues**: Configure multiple meeting venues that automatically rotate through the schedule
- **Holiday Management**: Automatically skips meetings on major U.S. holidays and the day after:
  - New Year's Day
  - Independence Day (July 4th)
  - Labor Day (First Monday in September)
  - Memorial Day (Last Monday in May)
  - Christmas Day
  - Last two Mondays of the year (end-of-year holiday period)
- **Topic Assignment**: Assigns weekly discussion topics from a curated list
- **PDF Export**: Download the generated schedule as a PDF document

## Usage

Simply open `index.html` in a web browser. The schedule will automatically generate for the current year (2026).

### Customization

You can customize the schedule by editing `samson.js`:

- **Venues**: Modify the `venues` array to add or change meeting locations
- **Topics**: Edit the topic arrays to customize discussion themes for each year
- **Year**: Change the year parameter in the `generateSchedule()` function call at the bottom of the file

## Technologies

- HTML5
- CSS (Bootstrap 5)
- JavaScript
- jsPDF (for PDF generation)
- html2canvas (for rendering to PDF)

## Files

- `index.html` - Main application page
- `samson.js` - Core scheduling logic
- `complete-list.txt` - Complete list of available discussion topics
- `images/` - Logo and image assets

## License

This project is created for The Samson Society community.
