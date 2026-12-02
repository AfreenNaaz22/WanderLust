# WanderLust - An Online Accommodation Listing Platform

### A Full-Stack Web Development Project

### Developed by Afreen Naaz


### About the Project

WanderLust is a full-stack web application inspired by Airbnb that allows users to explore and discover accommodation listings across different locations.

Users can create an account, log in, browse available properties, create their own listings, upload property images, and share their experiences through reviews and ratings.

The application provides authentication, authorization, listing management, image uploading, and review functionality.

### Features

- User Registration and Login
- Browse and Explore Accommodation Listings
- Create New Property Listings
- Edit and Delete Existing Listings
- Add Reviews and Ratings
- Delete Reviews
- User Authentication and Authorization
- Search Listings by Location
- Flash Messages for Success and Error Notifications
- Form Validation and Error Handling

### Technologies Used

- **Frontend:** HTML, CSS, Bootstrap, JavaScript, EJS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** Passport.js, Passport-Local-Mongoose
- **Image Storage:** Cloudinary, Multer
- **Validation:** Joi
- **Session Management:** Express-Session, Connect-Mongo
- **Deployment:** Render
- **Version Control:** Git and GitHub

### How to Run:

To start the project, follow these steps:

- Clone this repository.
- Open the project folder in **Visual Studio Code**.
- Open the terminal in the project directory.
- Make sure you are in the root folder where the `app.js` and `package.json` files are present.

#### REQUIREMENTS:

- Make sure **Node.js** and **npm** are installed.
- A **MongoDB Atlas** account or local MongoDB installation.
- A **Cloudinary** account for image uploads.
- A code editor such as Visual Studio Code.

#### Environment Variables:

Create a `.env` file in the root directory and configure the following variables:

ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret


Replace the placeholder values with your actual credentials.

#### For the Backend:

Open the terminal in the root project directory and run:

npm install
node app.js


The application will start at:

```text
http://localhost:8080
```


### Author

**Afreen Naaz**


