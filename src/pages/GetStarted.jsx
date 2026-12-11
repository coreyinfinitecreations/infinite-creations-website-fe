import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHero } from "../components/site/parts";
import Turnstile from "../components/site/Turnstile";
import { TURNSTILE_SITE_KEY } from "../components/site/turnstileConfig";

const GetStarted = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    projectType:
      searchParams.get("topic") === "studio-waitlist" ? "studio-waitlist" : "",
    budget: "",
    timeline: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Format phone number as user types
  const formatPhoneNumber = (value) => {
    // Remove all non-digits
    const phoneNumber = value.replace(/\D/g, "");

    // Format based on length
    if (phoneNumber.length < 4) {
      return phoneNumber;
    } else if (phoneNumber.length < 7) {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
    } else {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(
        3,
        6
      )}-${phoneNumber.slice(6, 10)}`;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    let formattedValue = value;

    // Format phone number
    if (name === "phone") {
      formattedValue = formatPhoneNumber(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.projectType)
      newErrors.projectType = "Please select a project type";
    if (!formData.message.trim())
      newErrors.message = "Please describe your project";
    if (TURNSTILE_SITE_KEY && !token)
      newErrors.captcha = "Please complete the security check";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);

      try {
        // Send form data to Web3Forms (which forwards to hello@infinitecreations.io)
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            access_key: "3b4ec01f-9bf9-472f-80a8-960275a2553b",
            name: formData.name,
            email: formData.email,
            company: formData.company,
            phone: formData.phone,
            project_type: formData.projectType,
            budget: formData.budget,
            timeline: formData.timeline,
            message: formData.message,
            subject: `New Project Inquiry from ${formData.name}`,
            from_name: formData.name,
            to_email: "hello@infinitecreations.io",
            "cf-turnstile-response": token,
          }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
          console.log("Form submitted successfully:", formData);
          setIsSubmitted(true);

          // Reset form
          setFormData({
            name: "",
            email: "",
            company: "",
            phone: "",
            projectType: "",
            budget: "",
            timeline: "",
            message: "",
          });
        } else {
          throw new Error(data.message || "Failed to submit form");
        }
      } catch (error) {
        console.error("Form submission error:", error);
        alert(
          "There was an error submitting your form. Please try again or contact us directly at hello@infinitecreations.io"
        );
      } finally {
        setToken("");
        setResetKey((k) => k + 1);
        setIsSubmitting(false);
      }
    } else {
      setErrors(newErrors);
    }
  };

  const field = (id, label, props = {}) => (
    <div className="ic-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        value={formData[id]}
        onChange={handleInputChange}
        {...props}
      />
      {errors[id] && <span className="ic-err">{errors[id]}</span>}
    </div>
  );

  if (isSubmitted) {
    return (
      <div className="ic-page">
        <PageHero eyebrow="Request received" title="Thank you. We will be in touch.">
          We have your details and will review them carefully before replying.
        </PageHero>
        <section className="ic-section">
          <div className="ic-wrap">
            <a href="/" className="ic-btn ic-btn-primary">
              Back to Home
            </a>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="ic-page">
      <PageHero eyebrow="Get started" title="Tell us where work gets stuck.">
        Share the process, system, customer experience, or growth goal you want
        to improve, or join the waitlist for Infinite Studio. We will help you
        define a practical next step.
      </PageHero>

      <section className="ic-section">
        <div className="ic-wrap" style={{ maxWidth: 760 }}>
          <form onSubmit={handleSubmit} noValidate>
            {field("name", "Full Name *", { type: "text", placeholder: "Enter your full name" })}
            {field("email", "Email Address *", { type: "email", placeholder: "Enter your email" })}
            {field("company", "Company Name", { type: "text", placeholder: "Enter your company name" })}
            {field("phone", "Phone Number", { type: "tel", placeholder: "(555) 123-4567", maxLength: 14, autoComplete: "tel" })}

            <div className="ic-field">
              <label htmlFor="projectType">Primary Need *</label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleInputChange}
              >
                <option value="">Select a primary need</option>
                <option value="studio-waitlist">Join the Infinite Studio waitlist</option>
                <option value="ai-automation">AI Automation</option>
                <option value="systems-integrations">Business Systems & Integrations</option>
                <option value="custom-software">Custom Software</option>
                <option value="digital-growth">Digital Growth</option>
                <option value="website-foundations">Websites & Digital Foundations</option>
                <option value="care-optimization">Care & Optimization</option>
                <option value="not-sure">Not Sure Yet</option>
              </select>
              {errors.projectType && <span className="ic-err">{errors.projectType}</span>}
            </div>

            <div className="ic-field">
              <label htmlFor="budget">Budget Range</label>
              <select id="budget" name="budget" value={formData.budget} onChange={handleInputChange}>
                <option value="">Select budget range</option>
                <option value="under-5k">Under $5,000</option>
                <option value="5k-10k">$5,000 - $10,000</option>
                <option value="10k-25k">$10,000 - $25,000</option>
                <option value="25k-50k">$25,000 - $50,000</option>
                <option value="over-50k">Over $50,000</option>
              </select>
            </div>

            <div className="ic-field">
              <label htmlFor="timeline">Timeline</label>
              <select id="timeline" name="timeline" value={formData.timeline} onChange={handleInputChange}>
                <option value="">Select timeline</option>
                <option value="asap">ASAP</option>
                <option value="1-month">Within 1 month</option>
                <option value="2-3-months">2-3 months</option>
                <option value="3-6-months">3-6 months</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>

            <div className="ic-field">
              <label htmlFor="message">What would you like to change? *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="6"
                placeholder="What happens today, where does it break down, who is affected, and what would a better result look like?"
              />
              {errors.message && <span className="ic-err">{errors.message}</span>}
            </div>

            <Turnstile onToken={setToken} resetKey={resetKey} />
            {errors.captcha && <span className="ic-err">{errors.captcha}</span>}

            <button type="submit" className="ic-btn ic-btn-primary" disabled={isSubmitting} style={{ marginTop: 12 }}>
              {isSubmitting ? "Sending..." : "Send My Request"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default GetStarted;
