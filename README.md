# StayFinder

A Node.js / Express web application for listing homes, signing users in, and letting hosts manage property listings with image uploads.

## Project Overview

This project uses Express, EJS templates, MongoDB/Mongoose, sessions, and Multer file uploads. Tailwind CSS is used for styling, and session persistence is stored in MongoDB via `connect-mongodb-session`.

## Main Features

- User authentication: signup, login, logout
- Host dashboard: add home, edit home, delete home
- Public pages: home listing, home details, explore, about, contact, hosting guides
- Favorites: add and remove favorite homes
- File upload for property images
- Persistent session store using MongoDB

## Technology Stack

- Node.js
- Express
- EJS templating
- MongoDB / Mongoose
- express-session
- connect-mongodb-session
- multer
- Tailwind CSS
- dotenv

## Requirements

- Node.js installed
- MongoDB connection string (Atlas or local)
- Git is optional

## Installation

1. Clone or copy the repository.
2. Open the project folder in a terminal.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root with the following variable:

```env
DB_PATH=<your-mongodb-connection-string>
```

If your MongoDB password contains special characters, URL-encode them.

## Scripts

- `npm run server` - start the server with `nodemon`
- `npm run tailwind` - compile Tailwind CSS from `views/input.css` to `public/output.css` in watch mode
- `npm start` - run both the server and Tailwind watch concurrently

## Running the App

```bash
npm start
```

Then open:

```
http://localhost:3000
```

## Environment Variables

- `DB_PATH` - MongoDB URI used by both Mongoose and session store
- `PORT` - optional; defaults to `3000` if not set

## Project Structure

- `app.js` - main application entrypoint
- `routes/` - Express routers for authentication, host management, and store pages
- `controllers/` - request handlers for auth, host, store, and errors
- `models/` - Mongoose schemas for `User` and `Home`
- `views/` - EJS templates and partials
- `public/` - static assets and compiled Tailwind CSS output
- `uploads/` - uploaded property image files
- `utils/` - utility helpers such as `rootPath.js`

## Routes

### Authentication

- `GET /login` - login page
- `POST /login` - process login
- `GET /signup` - signup page
- `POST /signup` - create account
- `GET /logout` - log out user

### Store / Public Pages

- `GET /` - homepage with property list
- `GET /home/:homeId` - property detail page
- `GET /about-us`
- `GET /contact-us`
- `POST /contact-us`
- `GET /explore`
- `GET /become-host`
- `GET /hosting-guide`
- `GET /host-resources`
- `GET /terms`
- `GET /favourites` - favorites page
- `POST /favourites` - add a favorite
- `POST /remove-favourites` - remove a favorite

### Host Pages

- `GET /host/host-home` - host home management list
- `GET /host/host-home/:homeId` - host property details
- `GET /host/edit-home/:homeId` - edit existing home
- `POST /host/edit-home` - save home edits
- `GET /host/delete-home/:homeId` - delete home
- `GET /host/add-home` - add home form
- `POST /host/add-home` - create new home listing

## Models

### UserModel

- `firstName`
- `lastName`
- `email`
- `password` (hashed)
- `userType` (`guest` or `host`)
- `favourites` (array of `Home` ObjectIds)

### HomeModel

- `propertyTitle`
- `propertyType`
- `country`
- `state`
- `city`
- `fullAddress`
- `nearbyLandmark`
- `guests`
- `bedrooms`
- `beds`
- `bathrooms`
- `amenities`
- `price`
- `description`
- `image`

## Known Issues and Improvements

This README includes known issues discovered during analysis. These are important if you want to harden the app or prepare it for production.

### Security and correctness

- The host authorization middleware in `app.js` is declared after `hostRouter`, so host routes are not properly protected.
- `express-session` uses a hard-coded secret instead of a secure environment variable.
- `express.urlencoded()` is used without `extended` or request size limits.
- File upload handling does not validate file type or limit file size.
- The delete route uses `GET /host/delete-home/:homeId`, which is unsafe for destructive actions.
- Session stores the full user document in `req.session.user` instead of only a minimal identifier.
- The app serves uploaded files directly from `uploads/`, which can increase attack surface.
- There is no CSRF protection for forms.

### Performance

- Many pages use `HomeModel.find()` without pagination or filters.
- Host listings are not scoped to the current host owner.
- Some save operations do not wait for database completion before redirecting.

## Suggested improvements

- Add `SESSION_SECRET` and use `cookie` options like `httpOnly`, `secure`, and `sameSite`
- Move auth middleware before protected routes
- Change destructive endpoints to `POST` or `DELETE`
- Add request validation and error-handling middleware
- Use file type validation and storage path sanitization in Multer
- Add pagination to property listings
- Limit static exposure of uploads or serve images through a safe route

## Notes

- Tailwind input is located at `views/input.css` and compiled to `public/output.css`.
- App startup depends on a valid MongoDB URI in `.env`.
- The codebase currently uses `nodemon` for automatic restart.

---

If you want, I can also help update `app.js` and router middleware to fix the security issues and improve startup flow.