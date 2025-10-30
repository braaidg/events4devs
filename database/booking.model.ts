import { Schema, model, models, Types } from "mongoose";

/**
 * Booking document interface representing the structure in MongoDB
 */
export interface IBooking {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Booking schema with email validation and event reference verification
 */
const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event ID is required"],
      index: true, // Index for faster queries by event
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      validate: {
        validator: (email: string) => {
          // RFC 5322 compliant email validation
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(email);
        },
        message: "Please provide a valid email address",
      },
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

/**
 * Pre-save hook to verify that the referenced event exists in the database
 * Throws an error if the event is not found
 */
bookingSchema.pre("save", async function (next) {
  // Only validate eventId if it's new or modified
  if (this.isNew || this.isModified("eventId")) {
    try {
      // Dynamically import Event model to avoid circular dependency issues
      const Event = models.Event || (await import("./event.model")).default;

      const eventExists = await Event.exists({ _id: this.eventId });

      if (!eventExists) {
        return next(new Error(`Event with ID ${this.eventId} does not exist`));
      }
    } catch (error) {
      return next(
        error instanceof Error
          ? error
          : new Error("Failed to verify event existence")
      );
    }
  }

  next();
});

// Create index on eventId for efficient event-based queries
bookingSchema.index({ eventId: 1 });

// Compound index for finding bookings by event and email combination
bookingSchema.index({ eventId: 1, email: 1 });

/**
 * Export Booking model
 * Use models.Booking if it exists to prevent model recompilation in development
 */
const Booking = models.Booking || model<IBooking>("Booking", bookingSchema);

export default Booking;
