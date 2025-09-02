Sure! Here’s a **professional README file** for your OralVis Healthcare backend project. You can place it in the `backend/` folder as `README.md`.

---

# OralVis Healthcare Backend

## **Project Overview**

This is the backend for the **OralVis Healthcare Web App**, which allows:

* **Technicians** to log in and upload patient scan images.
* **Dentists** to log in and view stored scans with PDF download capability.

The backend handles **authentication, role-based access, image uploads to Cloudinary, and data storage in MongoDB Atlas**.

---

## **Tech Stack**

* **Node.js** with **Express** – REST API server
* **MongoDB Atlas** – Database for users and scans
* **JWT** – Authentication and role-based access
* **Cloudinary** – Cloud storage for scan images
* **Multer** – Handling file uploads
* **bcryptjs** – Password hashing

---

## **Preconfigured Users**

| Role       | Email                                                   | Password  |
| ---------- | ------------------------------------------------------- | --------- |
| Technician | [technician@example.com](mailto:technician@example.com) | Tech\@123 |
| Dentist    | [dentist@example.com](mailto:dentist@example.com)       | Dent\@123 |

> Users are automatically seeded when the server starts.

---

## **Environment Variables**

Create a `.env` file in the `backend` folder with the following:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

---

## **Installation & Setup**

1. Clone the repository:

```bash
git clone https://github.com/aliabrar21/OralVis-Healthcare-Backend
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

* The server will start on `http://localhost:5000`.
* Preconfigured users will be automatically created in MongoDB.

---

## **API Endpoints**

### **Auth**

* **POST `/api/auth/login`** – Login with email and password

  **Request Body:**

  ```json
  {
    "email": "technician@example.com",
    "password": "Tech@123"
  }
  ```

  **Response:**

  ```json
  {
    "token": "jwt_token_here",
    "role": "technician",
    "name": "John Technician"
  }
  ```

---

### **Scans**

* **POST `/api/scans/upload`** – Upload a patient scan (Technician only)

  **Form Fields:**

  * `patientName`
  * `patientID`
  * `scanType` (default: RGB)
  * `region` (Frontal / Upper Arch / Lower Arch)
  * `scanImage` (JPG/PNG file)

* **GET `/api/scans`** – Get all scans (Dentist only)

  **Response Example:**

  ```json
  [
    {
      "_id": "64f1a0f4c5b9e3",
      "patientName": "John Doe",
      "patientID": "P123",
      "scanType": "RGB",
      "region": "Frontal",
      "imageUrl": "https://res.cloudinary.com/...",
      "uploadedBy": "64f19ff7c5b9d0",
      "uploadDate": "2025-09-02T15:30:00Z"
    }
  ]
  ```

---

## **Notes**

* Technicians can only upload scans.
* Dentists can only view scans.
* Images are stored on **Cloudinary** and URLs are saved in **MongoDB Atlas**.
* JWT tokens expire in **1 day**.
* Logging out requires clearing `localStorage` on the frontend.

---

## **Author**

Abrar Ali – Full Stack Developer

---

