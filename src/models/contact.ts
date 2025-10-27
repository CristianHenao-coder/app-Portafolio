import { Schema, model, models } from "mongoose";

const ContactSchema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String },
    email: { type: String, required: true },
    phone: { type: Number },
    message: { type: String, required: true },
  },
  {
    timestamps: true,
    collection: "Contacts",
  }
);

const Contact = models.Contact || model("Contact", ContactSchema);
export default Contact;
