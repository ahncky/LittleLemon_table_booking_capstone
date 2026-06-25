# Little Lemon Table Booking Capstone

This project is a React implementation of the Little Lemon restaurant table
booking experience for the Meta Front-End Developer Capstone peer review.

## Features

- Mobile-first responsive reservation page
- Available reservation times that update when the selected date changes
- Client-side validation for name, email, date, time, and party size
- Accessible form labels, error messages, keyboard focus states, and semantic HTML
- Confirmation view after a successful reservation
- Unit tests for rendering, validation, and successful submission

## Tech Stack

- React
- Vite
- Vitest
- React Testing Library

## Run Locally

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Run the test suite:

```bash
npm test
```

Build the production version:

```bash
npm run build
```

## Project Notes

The reservation API is represented by small local helper functions in
`src/utils/bookingApi.js`. This keeps the project easy to review while still
showing the booking flow, validation logic, and confirmation state from end to
end.

## Submission

Submit the public GitHub repository URL for peer review.
