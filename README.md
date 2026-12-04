# NextLevel Food – App Router

A recipe-sharing web application built with **Next.js App Router**, allowing users to explore meals, view recipes, and share their own creations with the community.

## 🌐 Live Demo
[Click Here](https://nextjs-meals-app-final.vercel.app/)

## 📸 Preview

![nextjs-meals-app-app-router](./public/site.png)


## Features

- Browse and explore shared meals.
- View individual meal details with dynamic routes.
- Share new meals through a form.
- Upload meal images to AWS S3.
- Store meal data using SQLite.
- Server Actions for form submissions.
- Form state management using `useActionState`.
- Submission status handling using `useFormStatus`.
- Dynamic metadata for individual meal pages.
- Loading, error, and not-found UI states.
- Responsive user interface.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- JavaScript
- SQLite
- better-sqlite3
- AWS S3
- CSS Modules

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sherifkhater-dev/nextjs-meals-app-app-router.git
```

### 2. Navigate to the project directory

```bash
cd nextjs-meals-app-app-router
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure AWS S3

This project uses AWS S3 to store uploaded meal images.

Before running the application:

- Create an S3 bucket.
- Configure AWS credentials using the AWS SDK's default credential provider chain.
- Update the bucket name and region in `lib/meals.js`.
- Update the remote image hostname in `next.config.mjs`.
- Ensure the bucket permissions allow the application to access the images.

**Note:** Never commit AWS access keys or other sensitive credentials to GitHub.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database

The application uses SQLite with `better-sqlite3` to store meal information.

A sample database (`meals.db`) is included in the repository.

To initialize the database manually:

```bash
node initdb.js
```

## Project Structure

```text
├── app/
│   ├── community/
│   ├── components/
│   ├── meals/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── assets/
├── lib/
│   ├── actions.js
│   └── meals.js
├── public/
├── initdb.js
├── meals.db
├── next.config.mjs
└── package.json
```

## Build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

---

**Author:** Sherif Khater

**GitHub:** [sherifkhater-dev](https://github.com/sherifkhater-dev)
