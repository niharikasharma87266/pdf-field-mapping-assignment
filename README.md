# PDF Field Mapping & Annotation Management

This project is submitted as part of the **Junior Full Stack Developer Assignment** for Imperative Business Ventures Ltd.

---

## git init
 Features
- Upload and preview PDF files
- Add field bounding boxes (BBox) with coordinates
- Map fields with metadata (field name, header, type, etc.)
- Save field mappings to the backend (`/bulk` API)
- Fetch saved mappings and metadata (`/fetch` API)
- Display JSON output of mapped fields
- Highlight annotated fields on PDF preview

---

##  Tech Stack
- **Frontend:** React, Redux Toolkit Query (RTK Query)
- **Backend:** Node.js, Express
- **Database:** MongoDB / PostgreSQL (depending on backend setup)

---

##  Project Structure
pdf-field-mapping-assignment/
│
├── frontend/ # React + RTK Query code
│ ├── src/
│ │ ├── components/ # UI Components
│ │ ├── features/ # Redux Toolkit slices + RTK Query
│ │ ├── pages/ # Pages (Upload, Mapping, View)
│ │ └── App.js
│ └── package.json
│
├── backend/ # Node.js + Express APIs
│ ├── models/ # Mongoose/Sequelize Models
│ ├── routes/ # API Routes (/bulk, /fetch)
│ ├── controllers/
│ └── server.js
│
└── README.md # Project documentation






##  How to Run

### 1. Clone Repository
```bash
git clone https://github.com/niharikasharma87266/pdf-field-mapping-assignment.git
cd pdf-field-mapping-assignment


## setup backend
cd backend
npm install
npm start


## setup frontend
cd frontend
npm install
npm run dev

