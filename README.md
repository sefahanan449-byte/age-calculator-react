# Age Calculator App (React)

A React app that calculates a person's exact age in years, months and days from their date of birth. It is a solution to the [Age Calculator App challenge](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q) on Frontend Mentor.

## Live Demo

- Live site: https://your-app-name.vercel.app
- Repository: https://github.com/sefahanan-byte/age-calculator-react

## Features

- Calculates age in years, months and days after submitting a valid date
- Form validation with error messages when:
  - any field is empty
  - the day is not between 1 and 31
  - the month is not between 1 and 12
  - the date is in the future
  - the date does not exist (for example 31/04/1991)
- Animated count-up of the result numbers
- Responsive layout for mobile and desktop
- Hover and focus states on all interactive elements

## Built With

- [React](https://react.dev/) (hooks: useState, useEffect)
- [Vite](https://vitejs.dev/)
- CSS3 (custom properties, Flexbox, media queries)

## Project Structure

age-calculator-react/
├── public/
├── src/
│   ├── components/
│   │   ├── DateInput.jsx        # Reusable input with label and error message
│   │   └── AnimatedNumber.jsx   # Counts up to the result value
│   ├── utils/
│   │   ├── validate.js          # Form validation logic
│   │   └── calculateAge.js      # Age calculation logic
│   ├── App.jsx                  # Main component and state
│   ├── index.css                # Styles
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
└── vite.config.js
## Getting Started

### Requirements

- [Node.js](https://nodejs.org/) (LTS version)

### Installation

git clone https://github.com/sefahanan-byte/age-calculator-react.git
cd age-calculator-react
npm install
npm run dev
Then open http://localhost:5173 in your browser.

### Build for production

npm run build
## How It Works

1. The user enters day, month and year.
2. validate.js checks every field and returns error messages.
3. If there are no errors, calculateAge.js subtracts the birth date from today's date, borrowing days and months where needed.
4. App.jsx stores the result in state and AnimatedNumber displays it.

## What I Learned

- Managing form state with React hooks
- Building reusable components with props
- Validating dates in JavaScript, including leap years and invalid dates
- Animating values with requestAnimationFrame
- Making a layout responsive with a mobile-first approach

## Author

- GitHub: [@sefahanan449-byte](https://github.com/sefahanan-byte)
- Frontend Mentor: [@sefahanan449-byte](https://www.frontendmentor.io/profile/sefahanan-byte)