### Website Navigator App (MERN Stack) ###

A full-stack web application that allows users to upload an Excel file containing website URLs and navigate through them using Previous and Next buttons.

## Features ##

* Upload Excel (.xlsx) file
* Extract URLs from uploaded file
* Display websites inside the app (iframe)
* Navigate between websites using Next / Previous buttons
* Page counter (e.g., 1 / 5)
* Open blocked websites in a new tab

## Tech Stack ##

## Frontend ##

* React (Vite)
* CSS

## Backend ##

* Node.js & nodemon
* Express.js
* Multer (file upload)
* XLSX (Excel parsing)

## Project Structure ##


web-navigator/
│
├── backend/
│	└── uploadRoute.js
│   ├── uploads/
│   ├── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadFile.jsx
│   │   │   ├── NavButtons.jsx
|    |    |   |---- Navbar.jsx
|    |    |   |----Navbar.css
|    |    |   |----UploadFile.css
│   │   ├── App.jsx
|    |    |--- App.css
│
└── README.md
```

---

## Setup Instructions ##

## 1. Clone the Repository ##

git clone <your-repo-link>
cd web-navigator

## 2. Backend Setup ##

cd backend
npm install
npm run dev

Server will run on:
http://localhost:5000

## 3. Frontend Setup ##

cd frontend
npm install
npm run dev

App will run on:

http://localhost:5173


##  How It Works

1. Upload an Excel file containing URLs
2. Backend:

   * Saves file in `uploads/`
   * Reads Excel using `xlsx`
   * Extracts URLs
   * Sends them to frontend
3. Frontend:

   * Stores URLs in state
   * Displays current URL in iframe
   * Allows navigation using buttons


##  Excel File Format ##

Ensure your Excel file has this structure:

| id | name       | url                                                  |
| -- | ---------- | ---------------------------------------------------- |
| 1  | WikiReact  | https://en.wikipedia.org/wiki/React_(software)       |
| 2  | GeeksHooks | https://www.geeksforgeeks.org/reactjs/reactjs-hooks/ |
| 3  | w3JS       | https://www.w3schools.com/whatis/whatis_js.asp       |


## Important Notes ##

* Some websites (like GeeksforGeeks, W3Schools) block iframe embedding due to security policies.
* In such cases, use the **"Open in new tab"** option.
* Make sure `uploads/` folder exists in backend.


## Features Preview ##

* Upload Excel file
* View extracted URLs
* Navigate websites
* Responsive UI

##  License

This project is for learning and educational purposes (Job Assignment).


## Author

Developed by Nandini M, as part of a MERN stack assignment (Crio.do)

===
