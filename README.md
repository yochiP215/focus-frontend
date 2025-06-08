# Focus-Flow 🏨

A flagship application for discovering, rating, and saving hotels. This README provides a comprehensive overview of the user flow and key features of the project.

## ✨ Key Features

*   **Smart Onboarding System:** A tailored entry experience for new and returning users.
*   **Advanced Search:** Autocomplete, search history, and robust edge-case handling.
*   **Personal User Profile:** Manage details, account settings, and view personalized content.
*   **Detailed Rating & Review System:** Includes adding comments and filtering by rating.
*   **Favorite Hotels List:** Quick access to hotels the user has liked.
*   **Infinite Scrolling:** A smooth and seamless user experience for content discovery.

---

## 🚀 User Flow

Below is a detailed breakdown of the main processes and screens within the application.

### 1. Onboarding & Initial Entry

*   **Splash Screen:** The application logo is displayed for 4 seconds upon launch.
*   **First-Time User Check:**
    *   **On first launch:** The user is guided through a 3-screen tutorial.
        *   **Screens 1 & 2:** Include a `Next` button to proceed to the next screen.
        *   **Screens 2 & 3:** Include a `Skip` button to navigate directly to the main feed.
    *   **On subsequent launches:** The user is taken directly to the main screen (`UserFeed`).

### 2. The Main Screen (`UserFeed`)

The main screen is composed of the following elements:
*   **Search Bar:** Accompanied by a magnifying glass icon.
*   **Default Carousel:** Displays hotels in Jerusalem by default.
*   **Favorite Hotels Carousel:** *This carousel only appears if the user has "liked" any hotels*.
    *   At the end of the carousel, a button directs the user to a page with all their favorite hotels.
*   **Infinite Scroll List:** Loads 10 additional hotels each time the user scrolls down.
*   **Profile Area:**
    *   **Profile Picture:** An anonymous avatar by default, or a personal picture if the user is logged in.
    *   **Plus (+) Button:** For quickly adding a new review.

### 3. Search Flow 🔍

*   **Clicking the Search Bar (without typing):** Displays auto-suggestions based on recent searches.
*   **While Typing:** Smart autocomplete suggestions appear based on the entered text.
*   **Clicking Search Icon without Text:** An error message is displayed.
*   **Searching with Valid Text:** The user is navigated to a results page showing the relevant hotel(s).
*   **Searching for Non-Existent Text:** The user is taken to a page that displays an error message, followed by their recent searches.

### 4. Hotel Dashboard ⭐

This screen is displayed after a user clicks on any hotel in the app.
*   **Visual Content:** A main image and additional photos of the hotel.
*   **Navigation Button:** Opens `Google Maps` for turn-by-turn navigation from the user's current location.
*   **Statistics:** Average rating, total number of reviews, and the number of users who liked the hotel.
*   **"Add a Review" Button:**
    *   **If logged in:** Navigates directly to the "Add Review" page.
    *   **If not logged in:** Navigates to the login/signup screen.
*   **Reviews Section:**
    *   **Filter Reviews:** 5 clickable stars allow users to filter reviews by their rating. By default, the 3 most recent reviews are shown.
    *   **Review Details:** For each review, users can add a comment and view existing comments.
    *   **"View All" Button:** Navigates to a page displaying all reviews for that hotel with infinite scroll.

### 5. Profile & Account Management 👤

Interaction begins from the profile area on the `UserFeed`.
*   **Clicking the Profile Picture:**
    *   **If logged in:** Navigates to the personal profile page, where users can update details and access settings.
    *   **If not logged in:** The user is prompted to log in or sign up.
*   **Clicking the Plus (+) Button:**
    *   **If logged in:** Navigates directly to the "Add Review" page.
    *   **If not logged in:** Navigates to a screen offering a choice between `Sign In` and `Sign Up`.
*   **Settings Screen (for logged-in users):**
    1.  **Delete Account:** Opens a confirmation dialog. Upon confirmation, the account is permanently deleted.
    2.  **Log Out:** The user is logged out of the system.
    3.  **Change Password:** Navigates to a dedicated screen for changing the password.

### 6. Global Feature: Liking a Hotel ❤️

*   Wherever a hotel is displayed in the app, a **heart icon** is present.
*   Clicking the icon adds or removes the hotel from the user's list of favorites.

---

## 🛠️ Tech Stack (Example)

*   **Frontend:** React Native
*   **Backend:** Node.js, Express
*   **Database:** SQL SERVER / Firebase Firestore
*   **Authentication:** JWT / Firebase Auth

---

## ⚙️ Getting Started (Example)

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/focus-flow.git
    ```

2.  Navigate to the project directory:
    ```bash
    cd focus-flow
    ```

3.  Install dependencies:
    ```bash
    npm install
    ```

4.  Run the application:
    ```bash
    npm start
    ```