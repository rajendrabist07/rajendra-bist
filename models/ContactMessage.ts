import mongoose, { Schema, Document } from 'mongoose'

export interface IContactMessage extends Document {
  name: string
  email: string
  message: string
  source: string
  requestId?: string
  emailSent?: boolean
  resendMessageId?: string
  emailError?: string
  timestamp: Date
}

const ContactMessageSchema = new Schema<IContactMessage>({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 180 },
  message: { type: String, required: true, trim: true, maxlength: 3000 },
  source: { type: String, default: 'portfolio-contact' },
  requestId: { type: String, maxlength: 64 },
  emailSent: { type: Boolean, default: false },
  resendMessageId: { type: String, maxlength: 120 },
  emailError: { type: String, maxlength: 500 },
  timestamp: { type: Date, default: Date.now },
})

ContactMessageSchema.index({ timestamp: -1 })
ContactMessageSchema.index({ email: 1 })
ContactMessageSchema.index({ timestamp: 1 }, { expireAfterSeconds: 7776000 })

export default mongoose.models.ContactMessage ||
  mongoose.model<IContactMessage>('ContactMessage', ContactMessageSchema)
