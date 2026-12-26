# Job-Tracker-App
A user interface with authentication to manage your job applications.

## Table of contents
- [System Architecture](#system-architecture)
- [Dependencies](#dependencies)
- [Setup](#setup)
- [Usage](#usage)
- [Features](#features)
- [Showcase](#showcase)

## System Architecture
- Software design: Model-View-Controller (MVC)
### Model (Mongoose schema)
```mermaid
erDiagram
    users ||--o{ jobs : "has"
    users {
        ObjectId _id PK
        string email
        string password
        Date createdAt
        Date updatedAt
    }
    jobs {
        ObjectId _id PK
        ObjectId userId FK
        string role
        string company
        string type
        string status
        string notes
        Date createdAt
        Date updatedAt
        string location
        Date dateApplied
    }

```

## Dependencies
### Frontend (client)
- React.js
- Bootstrap
### Backend (server)
- Node.js
- Express.js
- MongoDB and Mongoose Object Data Modeling (ODM) library.
- JSON web tokens (JWT).
- bcrypt for hashing.

## Setup
### Backend
1. Ensure you are at the root folder.
2. Install dependencies: `npm install`
3. Using MongoDB Compass, create a database `job-tracker-example`, and create 2 collections `jobs` and `users`. Inside the collection, click the green **Add Data** button and import `job_tracker_example.jobs.json` and `job_tracker_example.users.json` files respectively.
4. Run the server: `node server.js`

### Frontend
1. Open a new terminal, and navigate to the frontend folder: `cd client`
2. Install dependencies: `npm install`
3. Run vite: `npm run dev`

## Usage
### Register
- All users must register an account to use the application. An alert will be shown to indicate a successful registration.
### Login
- Simple login page interface with JWT for session token and bcrypt for password comparison.

| Sample email | Sample password |
| -------- | -------- |
| admin@test.com | admin |

### Dashboard
- Displays the logged in user on the top right of the navigation bar
- Displays jobs saved into MongoDB belonging to the logged in user.
- Clicking **Update** on a card will open an offcanvas with a prefilled form based on the current value.
- Clicking **Delete** on a card will permanently delete the job entry.
### New
- Displays a form to input a new job entry. An alert will be shown to indicate a successful input.

## Features
### Filter
- User can sort by date in ascending or descending order, and add job type and status filters. Click **Apply** to set the filter.
### Pagination
- The pagination component displays a maximum of 5 entries per page to reduce scrolling.
- Applying a filter will automatically shift the pagination back to the first page.

## Showcase
### Creating and viewing a job entry
https://github.com/user-attachments/assets/a6eb6303-9745-412e-b759-396d99435d70
### Updating a job entry
https://github.com/user-attachments/assets/9b927da9-5823-4949-bbae-568d230d96b6
### Deleting a job entry
https://github.com/user-attachments/assets/14307c41-5844-4dc5-80c2-b205b5c07849
### Setting a search filter
https://github.com/user-attachments/assets/676bb6ea-82d1-4761-b118-a55d206793d1
### Sorting and pagination
https://github.com/user-attachments/assets/9cecfbd7-96cc-4641-9952-b0e6476b6492
