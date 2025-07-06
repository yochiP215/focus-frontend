/** Defines the data structure for a User in the application. */
export interface User {
    id: string;                 // Unique user ID.
    first_name: string;         // First name.
    last_name: string;          // Last name.
    profile_picture?: string;   // URL to profile picture (optional).
    country?: string;           // Country (optional).
    email?: string;             // Email address (optional).
    address?: string;           // Home address (optional).
}