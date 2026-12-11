# Front-End Forms Collection

A responsive collection of three front-end form examples built with semantic HTML5 and modern CSS:

- Registration form
- Account signup form
- Login form

The project demonstrates accessible form structure, native browser validation, responsive layout, and a clean black-and-white visual theme.

## Preview

![Website Preview](./website-preview.png)

Open `index.html` directly in a browser or serve the project with a local development server.

## Features

- Semantic HTML5 form elements
- Registration, signup, and login layouts
- Required-field and email validation
- Minimum password length validation
- Full keyboard and focus support
- Visible focus states for accessibility
- Responsive design for desktop, tablet, and mobile
- Reduced-motion support
- Reusable CSS variables
- Hover, focus, and active states

## Project Structure

```text
day-4-&-5/
|-- index.html    # Page structure and form markup
|-- style.css     # Layout, theme, responsiveness, and interactions
|-- website-preview.png # Captured website preview
`-- README.md     # Project documentation
```

## Getting Started

### Option 1: Open Directly

1. Download or clone this project.
2. Open `index.html` in a web browser.

### Option 2: Run a Local Server

From the project directory, run:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Form Details

### Registration Form

Collects:

- Full name
- Email address
- Phone number
- Date of birth
- Address

### Signup Form

Collects:

- Username
- Email address
- Password
- Password confirmation

The password fields require at least eight characters.

### Login Form

Collects:

- Email address
- Password

## Validation

This project uses HTML5 validation attributes such as `required`, `type="email"`, and `minlength="8"`.

The forms currently submit to `action="#"` and do not connect to a backend or persist user data. A server-side implementation is required for authentication, account creation, and secure data handling.

## Customization

The main theme colors, spacing, border radius, and shadow values are defined as CSS variables in `style.css`:

```css
:root {
    --black: #000000;
    --white: #ffffff;
    --background: #f4f4f4;
    --radius: 12px;
}
```

Update these variables to change the visual theme consistently across the page.

## Browser Support

The interface uses standard HTML and CSS features supported by modern browsers, including:

- Chrome
- Edge
- Firefox
- Safari

## Security Notes

This is a front-end demonstration only. Do not use the existing forms to collect real passwords or sensitive information without:

- HTTPS
- Server-side validation
- Secure password hashing
- Authentication safeguards
- CSRF protection
- Appropriate privacy and security controls

## Technologies

- HTML5
- CSS3

## License

No license has been specified for this project. Add an appropriate license before redistribution or commercial use.
