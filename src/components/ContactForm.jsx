import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const initial = {
  name: "",
  email: "",
  phone: "",
  subject: "Appointment enquiry",
  message: "",
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  else if (values.name.trim().length < 2)
    errors.name = "Name must contain at least 2 characters.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
    errors.email = "Enter a valid email address.";
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!/^\+?[0-9\s()-]{10,15}$/.test(values.phone.trim()))
    errors.phone = "Enter a valid phone number (10–15 digits).";
  if (!values.message.trim())
    errors.message = "Please tell us how we can help.";
  else if (values.message.trim().length < 10)
    errors.message = "Please enter at least 10 characters.";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSubmitted(false);
      const firstInvalid = Object.keys(nextErrors)[0];
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setValues(initial);
      setErrors({});
    }, 650);
  };

  return (
    <div className="form-card">
      <div className="form-heading">
        <span className="eyebrow">SEND US A MESSAGE</span>
        <h2>How can we help you?</h2>
        <p>
          Share a little about what you're looking for and our team can guide
          you on the next step.
        </p>
      </div>
      {submitted && (
        <div className="success-message" role="status">
          <CheckCircle2 size={20} />
          <div>
            <strong>Thank you for reaching out!</strong>
            <span>
              This is a demo confirmation. Your message has not been sent to the
              clinic because this website has no backend.
            </span>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="field">
            <label htmlFor="name">
              Full name <span>*</span>
            </label>
            <input
              id="name"
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Your name"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <small id="name-error" className="field-error">
                {errors.name}
              </small>
            )}
          </div>
          <div className="field">
            <label htmlFor="email">
              Email address <span>*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <small id="email-error" className="field-error">
                {errors.email}
              </small>
            )}
          </div>
        </div>
        <div className="form-row">
          <div className="field">
            <label htmlFor="phone">
              Phone number <span>*</span>
            </label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              placeholder="+91 1111 222 333"
              autoComplete="tel"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <small id="phone-error" className="field-error">
                {errors.phone}
              </small>
            )}
          </div>
          <div className="field">
            <label htmlFor="subject">Enquiry type</label>
            <select
              id="subject"
              name="subject"
              value={values.subject}
              onChange={handleChange}
            >
              <option>Appointment enquiry</option>
              <option>General question</option>
              <option>Service information</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="message">
            Your message <span>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={values.message}
            onChange={handleChange}
            placeholder="Tell us a little about your goals or enquiry..."
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <small id="message-error" className="field-error">
              {errors.message}
            </small>
          )}
        </div>
        <button
          className="btn btn-primary submit-btn"
          type="submit"
          disabled={loading}
        >
          {loading ? "Preparing confirmation..." : "Send enquiry"}{" "}
          <Send size={16} />
        </button>
        <p className="form-note">
          * Required fields. This demonstration form does not transmit or store
          personal information.
        </p>
      </form>
    </div>
  );
}
