/**
 * Database models barrel export
 * Provides a single entry point for importing all database models
 *
 * Usage:
 * import { Event, Booking } from '@/database';
 */

export { default as Event } from "./event.model";
export { default as Booking } from "./booking.model";

// Export types for use throughout the application
export type { IEvent } from "./event.model";
export type { IBooking } from "./booking.model";
