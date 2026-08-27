# ✨ My Notes App

Aesthetic notes app built with React.

## Features

- Create notes
- Edit notes
- Delete notes
- Search notes
- Form validation
- Last edited timestamp
- localStorage persistence
- Responsive design

## localStorage Approach

I store all notes as an array of objects in localStorage. Each note contains a unique ID, title, content, and last edited timestamp. The notes array is converted into JSON before being saved and parsed back when the app loads. This allows notes to remain available even after refreshing the page.

## Built With

- React
- JavaScript
- CSS
- Browser localStorage
