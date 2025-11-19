# URL Shortener — README

## 1. **Project Approach (High-Level Explanation)**

This URL-shortening system is designed with a clear separation of responsibilities and a simple, scalable flow. The goal is to convert long URLs into short, easy-to-share links while tracking click analytics.

### **1. Frontend–Backend Architecture**

The application follows a clean split:

* **Frontend (React + Tailwind CSS)** handles user input, displays results, and communicates with the backend.
* **Backend (Node.js + Express + MongoDB)** manages business logic, validation, code generation, redirection, and analytics.

This separation ensures maintainability, scalability, and cleaner design.

---

### **2. Core Logic & System Flow**

1. **User enters a long URL.**
2. Backend validates the URL and generates a **unique short code**.
3. The code + original URL is saved in MongoDB.
4. Backend returns a **shortened URL** to the frontend.
5. When the user opens the short URL:

   * Backend looks up the code
   * Redirects to the original URL
   * Increments the click counter
6. Stats API provides total clicks & creation timestamp.

This straightforward flow ensures reliability and minimal latency.

---

### **3. Data Modeling Approach**

A single MongoDB document structure (`ShortUrl`) is enough:

* `code` → unique short identifier
* `originalUrl` → long target URL
* `clicks` → total times link was used
* `createdAt` → timestamp for analytics

This model supports:

* Fast lookup
* Efficient redirection
* Basic analytics
* Future scalability (e.g., expiry dates, advanced stats)

---

### **4. URL Validation Approach**

The backend validates URLs using built-in URL parsing to ensure:

* Only valid HTTP/HTTPS URLs are processed
* Invalid strings are rejected early

This prevents unsafe or malformed URLs from entering the system.

---

### **5. Short Code Generation Approach**

The system uses a **random unique code generator** (e.g., nanoid). This ensures:

* Low collision probability
* Short, readable codes
* Non-sequential IDs for basic security

---

### **6. Redirection + Click Tracking Logic**

When a user accesses a short link:

* Backend searches for the code
* If found → increments click counter → issues an HTTP redirect
* If not → returns a clean 404 JSON response

This keeps analytics accurate and predictable.

---

### **7. Frontend Application Approach**

The React frontend focuses on simplicity:

* Home page: URL input → get short link → show + copy
* Stats page: input code → show analytics

The UI is intentionally minimal to showcase core functionality clearly.

---

## 2. **Project Structure & Details**

### **Backend (Node.js + Express + MongoDB)**

* URL validation
* Unique code generation
* Redirection handling
* Click counter
* Stats endpoint
* Environment variables for config

#### **API Endpoints**

1. **POST `/api/shorten`**

   * Takes `{ url: "https://..." }`
   * Validates URL
   * Generates short code
   * Stores in DB
   * Returns `{ code, shortUrl, ... }`

2. **GET `/:code`**

   * Finds URL by code
   * Increments `clicks`
   * Redirects to `originalUrl`

3. **GET `/api/stats/:code`**

   * Returns code, original URL, clicks, createdAt

---

### **Frontend (React + Tailwind + React Router)**

* **Home Page**

  * Input field for URL
  * Shorten button
  * Display shortened URL
  * Copy-to-clipboard option
  * Optional: last 5 generated URLs (local session)

* **Stats Page**

  * Input for code
  * Displays click stats and creation date

---

## 3. **How to Run the Project**

### **Backend Setup**

```bash
cd backend
npm install
```

Create a `.env` file:

```
MONGODB_URI=your_mongo_connection
PORT=5000
BASE_URL=http://localhost:5000
```

Then run:

```bash
npm run dev
```

---

### **Frontend Setup**

```bash
cd frontend
npm install
npm run dev
```

The app will run on:

```
http://localhost:5173
```

---

## 4. **Features Summary**

* URL shortening
* HTTP URL validation
* Click tracking
* stats API
* Minimal & responsive UI
* Copy-to-clipboard button
* Recently shortened URLs (bonus)

---

## 5. **Future Improvements (Optional)**

* QR code generation
* URL expiry options
* User accounts
* Advanced analytics dashboard

---

## 6. **License**

This project is created as an assignment and is free for educational use.
