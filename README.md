# File Upload & Management API

A backend API built with **Node.js**, **Express**, **Multer**, and **MongoDB** that allows users to upload files and retrieve them using filtering, sorting, and pagination.

---

## Overview

This project implements a scalable file management system where:

- Files are uploaded via `multipart/form-data`
- Files are validated by type and size
- Files are stored locally
- File metadata is stored in MongoDB
- Files can be queried efficiently using filters, sorting, and pagination

---

## Features

✔ File Upload  
✔ File Type Validation  
✔ File Size Validation  
✔ Metadata Persistence  
✔ Filtering Support  
✔ Sorting Support  
✔ Pagination Support  
✔ Error Handling  

---

## Tech Stack

- **Backend:** Node.js, Express.js  
- **File Handling:** Multer  
- **Database:** MongoDB  
- **Environment Management:** dotenv  

---

## Project Structure

```
file-api/
 ├── models/
 │    └── fileModel.js
 ├── routes/
 │    └── files.js
 ├── uploads/
 ├── .env
 ├── server.js
 ├── package.json
```

---

## Installation

### 1. Clone Repository

```
git clone <your-repo-url>
cd file-api
```

---

### 2. Install Dependencies

```
npm install
```

---

### 3. Configure Environment Variables

Create `.env` file:

```
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

---

### 4. Start Server

```
node server.js
```

Expected output:

```
Server running
DB Connected
```

---

## API Endpoints

---

### Upload File

**Endpoint**

```
POST /files/upload
```

**Request Type**

```
multipart/form-data
```

**Body**

| Key  | Type |
|------|------|
| file | File |

**Response**

```json
{
  "success": true,
  "data": {
    "name": "example.pdf",
    "type": "application/pdf",
    "size": 12345,
    "path": "uploads/filename.pdf"
  }
}
```

---

### List Files

**Endpoint**

```
GET /files
```

---

### Query Parameters

| Parameter | Description |
|----------|-------------|
| type | Filter by MIME type |
| minSize | Minimum file size |
| maxSize | Maximum file size |
| sortBy | name / size / uploadedAt |
| order | asc / desc |
| page | Page number |
| limit | Records per page |

---

### Examples

**Filter by Type**

```
/files?type=application/pdf
```

---

**Filter by Size Range**

```
/files?minSize=1000&maxSize=50000
```

---

**Sorting**

```
/files?sortBy=size&order=asc
```

---

**Pagination**

```
/files?page=1&limit=5
```

---

**Response**

```json
{
  "success": true,
  "totalRecords": 10,
  "totalPages": 2,
  "currentPage": 1,
  "data": [ ... ]
}
```

---

### Get File Details

**Endpoint**

```
GET /files/:id
```

**Response**

```json
{
  "success": true,
  "data": { ...file metadata... }
}
```

---

## Validation Rules

- Allowed Types:
  - image/jpeg
  - image/png
  - application/pdf

- File Size Limit:
  - 5 MB (configurable)

---

## Error Handling

**Invalid File Type**

```json
{
  "error": "Invalid file type"
}
```

---

**File Too Large**

```json
{
  "error": "File too large"
}
```

---

**Invalid ID**

```json
{
  "error": "Invalid ID"
}
```

---

## Scalability Considerations

✔ Pagination-based querying  
✔ MongoDB filtering pipeline  
✔ Sorting abstraction  
✔ Size/type validation  
✔ Disk-based storage  

---

## Possible Enhancements

- File Download API  
- File Delete API  
- Cloud Storage (AWS S3 / Cloudinary)  
- Authentication & Authorization  
- Swagger API Documentation  
- MongoDB Index Optimization  

---

## Author

Sri Priyan