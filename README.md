# URL Shortener

This is a backend project I built to understand how URL shortening services work. It takes a long URL, generates a unique short ID for it, and allows users to access the original URL through the shortened link.

I used Node.js, Express.js and MongoDB to build the application. I also added basic visit tracking to see how many times a shortened URL has been accessed.

## Features

- Generate short URLs from long links.
- Redirect users to the original URL using a short ID.
- Store URLs in MongoDB.
- Track visits whenever someone opens a shortened link.
- View the total number of clicks and visit history for a URL.

## Tech Stack

- **Node.js** – Backend runtime.
- **Express.js** – Handling routes and API requests.
- **MongoDB** – Storing URL information.
- **Mongoose** – Managing MongoDB data.
- **NanoID** – Generating unique short IDs.

## Project Structure

```text
url-shortener/
│
├── controllers/
│   └── url.js
│
├── models/
│   └── url.js
│
├── routes/
│   └── url.js
│
├── connect.js
├── index.js
├── package.json
└── .gitignore
```

## Getting Started

If you want to run this project on your local machine, follow these steps.

### 1. Clone the repository

```bash
git clone https://github.com/ANIL-Dudi/url-shortener.git
```

### 2. Open the project folder

```bash
cd url-shortener
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running locally. The application uses the `short_url` database.

### 5. Run the server

```bash
npm start
```

The server will start at:

`http://localhost:8001`

## API Endpoints

### 1. Create a Short URL

**POST** `/url`

Send a long URL in the request body:

```json
{
  "url": "https://www.example.com"
}
```

The API generates a unique short ID in response.

### 2. Redirect to Original URL

**GET** `/:shortId`

Opening a shortened URL redirects the user to its original destination and records the visit.

### 3. Get URL Analytics

**GET** `/url/analytics/:shortId`

Returns the total number of visits and the visit history associated with a short URL.

## What I Learned

While building this project, I got practical experience with:

- Creating REST APIs using Express.js.
- Connecting a Node.js application to MongoDB.
- Working with Mongoose schemas and models.
- Organizing backend code using routes and controllers.
- Generating unique IDs and handling URL redirection.
- Tracking user activity through database records.

## Future Improvements

I plan to improve this project by adding:

- Custom short URLs.
- User authentication.
- QR code generation.
- Better click analytics.
- URL expiration.
- Rate limiting and input validation.

## Author

**Anil Dudi**

[GitHub](https://github.com/ANIL-Dudi) | [LinkedIn](https://www.linkedin.com/in/anil-dudi-4ba88a24a)

If you find this project interesting, feel free to explore the code and share your suggestions.
