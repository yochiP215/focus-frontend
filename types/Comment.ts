/** Represents a single comment on a review. */
export interface Comment {
    id: string;        // Unique comment ID.
    reviewId: string;  // ID of the parent review.
    userId: string;    // ID of the authoring user.
    text: string;      // The comment's text content.
    timestamp: string; // Creation timestamp.
}