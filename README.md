# Subscription Tracker API
### *A Production-Ready SaaS Backend for Automated Subscription Lifecycle Management*

Built with the **MERN** stack (minus React for now) and enhanced with **Arcjet** for security and **Upstash** for serverless workflows. This API automates the entire process of tracking subscriptions, calculating renewal dates, and sending timely email reminders.

## Key Features
* **Automated Workflows:** Uses Upstash Workflow to "sleep" and "wake up" to send reminders at 7, 5, 2, and 1-day intervals.
* **Advanced Security:** Integrated with **Arcjet** for Bot Detection, Rate Limiting, and Shield protection.
* **Smart Database Logic:** Custom Mongoose pre-save hooks to auto-calculate renewal dates based on subscription frequency (Daily, Weekly, Monthly, Yearly).
* **Robust Auth:** Secure user authentication using **JWT (JSON Web Tokens)** and **bcrypt** for password hashing.
* **Professional Emails:** Dynamic HTML email templates delivered via **Nodemailer**.

## Tech Stack
* **Runtime:** Node.js (ES Modules)
* **Framework:** Express.js
* **Database:** MongoDB (via Mongoose)
* **Security:** Arcjet
* **Automation:** Upstash QStash/Workflow
* **Utilities:** Day.js, Cookie-Parser, Dotenv

---

## Installation & Setup

### 1. Prerequisites
Ensure you have **Node.js** and **npm** installed. You will also need accounts with **MongoDB Atlas**, **Upstash**, and **Arcjet**.

### 2. Clone the Repository
```bash
git clone https://github.com/your-username/subscription-tracker.git
cd subscription-tracker
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Environment Variables
Create a file named `.env.development.local` in the root directory and add your credentials:

```env
# Server
PORT=5500
SERVER_URL="http://localhost:5500"

# Database
DB_URI=your_mongodb_connection_string

# Auth
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN="7d"

# Security (Arcjet)
ARCJET_KEY=your_arcjet_key
ARCJET_ENV="development"

# Automation (Upstash)
QSTASH_URL=your_qstash_url
QSTASH_TOKEN=your_qstash_token

# Email (Nodemailer)
EMAIL_PASSWORD=your_app_password
```

### 5. Run the Application
```bash
npm start
```

---

## API Endpoints

### **Authentication**
* `POST /api/v1/auth/sign-up` - Register a new user
* `POST /api/v1/auth/sign-in` - Login and receive JWT
* `POST /api/v1/auth/sign-out` - Clear session

### **Subscriptions**
* `POST /api/v1/subscriptions` - Create a subscription (triggers workflow)
* `GET /api/v1/subscriptions/user/:id` - Get all subscriptions for a specific user

---

## How it Works (The Logic)
### **The Renewal Math**
Inside `models/subscription.model.js`, we don't ask the user for a renewal date. The system calculates it automatically:
```javascript
this.renewalDate = new Date(this.startDate);
this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
```

### **The "Time-Travel" Workflow**
Instead of running a cron job every minute (which is expensive), we use **Upstash Workflow**. When a subscription is created, the API sends a request to Upstash to "wake up" the server at specific intervals to send emails.

