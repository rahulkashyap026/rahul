/**
 * CONTACT CONFIGURATION
 * =======================
 * Contact section, form fields, and contact methods
 */

export interface ContactMethod {
  id: string;
  icon: string;
  label: string;
  value: string;
  link?: string; // href for links (mailto:, tel:, etc.)
  description?: string;
  isClickable: boolean;
}

export interface FormField {
  id: string;
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio";
  placeholder?: string;
  required: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string; // regex pattern
  options?: { value: string; label: string }[]; // for select, radio, checkbox
  helpText?: string;
  validation?: {
    required?: string;
    pattern?: string;
    minLength?: string;
    maxLength?: string;
  };
}

export const contactConfig = {
  // Section Settings
  enabled: true,
  id: "contact",
  title: "Let's Work Together",
  subtitle: "Get In Touch",
  description:
    "Have a project in mind? Let's discuss how I can help your business grow. I'm available for freelance projects, full-time roles, and collaborations.",

  // Contact Methods
  contactMethods: [
    {
      id: "email",
      icon: "📧",
      label: "Email",
      value: "rk3618973@gmail.com",
      link: "mailto:rk3618973@gmail.com",
      description: "Send me an email anytime",
      isClickable: true,
    },
    {
      id: "phone",
      icon: "📱",
      label: "Phone",
      value: "+91 8400364101",
      link: "tel:+918400364101",
      description: "Call or WhatsApp me",
      isClickable: true,
    },
    {
      id: "location",
      icon: "📍",
      label: "Location",
      value: "Kanpur, Uttar Pradesh, India",
      link: "https://maps.google.com/?q=Kanpur,Uttar Pradesh,India",
      description: "Based in Kanpur, available globally",
      isClickable: true,
    },
  ] as ContactMethod[],

  // Contact Form Configuration
  form: {
    id: "contact-form",
    title: "Send Me a Message",
    
    fields: [
      {
        id: "name",
        name: "name",
        label: "Your Name",
        type: "text",
        placeholder: "John Doe",
        required: true,
        minLength: 2,
        maxLength: 100,
        helpText: "Enter your full name",
        validation: {
          required: "Name is required",
          minLength: "Name must be at least 2 characters",
        },
      },
      {
        id: "email",
        name: "email",
        label: "Email Address",
        type: "email",
        placeholder: "john@example.com",
        required: true,
        pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        helpText: "We'll never share your email",
        validation: {
          required: "Email is required",
          pattern: "Please enter a valid email address",
        },
      },
      {
        id: "phone",
        name: "phone",
        label: "Phone Number (Optional)",
        type: "tel",
        placeholder: "+91 XXXXXXXXXX",
        required: false,
        helpText: "Include country code if international",
      },
      {
        id: "subject",
        name: "subject",
        label: "Subject",
        type: "text",
        placeholder: "Project Inquiry",
        required: true,
        minLength: 3,
        maxLength: 100,
        validation: {
          required: "Subject is required",
        },
      },
      {
        id: "service",
        name: "service",
        label: "Service Interested In",
        type: "select",
        required: false,
        options: [
          { value: "seo", label: "SEO" },
          { value: "meta-ads", label: "Meta Ads" },
          { value: "google-ads", label: "Google Ads" },
          { value: "social-media", label: "Social Media Marketing" },
          { value: "graphic-design", label: "Graphic Design" },
          { value: "web-design", label: "Web Design" },
          { value: "web-development", label: "Web Development" },
          { value: "ui-ux", label: "UI/UX Design" },
          { value: "other", label: "Other" },
        ],
      },
      {
        id: "budget",
        name: "budget",
        label: "Budget Range (Optional)",
        type: "select",
        required: false,
        options: [
          { value: "under-500", label: "Under ₹500" },
          { value: "500-1000", label: "₹500 - ₹1,000" },
          { value: "1000-5000", label: "₹1,000 - ₹5,000" },
          { value: "5000-10000", label: "₹5,000 - ₹10,000" },
          { value: "10000+", label: "₹10,000+" },
        ],
      },
      {
        id: "message",
        name: "message",
        label: "Message",
        type: "textarea",
        placeholder: "Tell me about your project, goals, and timeline...",
        required: true,
        minLength: 10,
        maxLength: 5000,
        helpText: "Provide detailed information about your project",
        validation: {
          required: "Message is required",
          minLength: "Message must be at least 10 characters",
        },
      },
      {
        id: "agree",
        name: "agree",
        label: "I agree to the privacy policy",
        type: "checkbox",
        required: true,
        validation: {
          required: "You must agree to the privacy policy",
        },
      },
    ] as FormField[],

    // Form Button
    submitButtonText: "Send Message",
    submittingButtonText: "Sending...",
    
    // Form Messages
    messages: {
      success: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      error: "Oops! Something went wrong. Please try again or contact me directly.",
      validationError: "Please fill in all required fields correctly.",
    },

    // Email Settings
    email: {
      to: "rk3618973@gmail.com",
      cc: null,
      bcc: null,
      replyTo: "rk3618973@gmail.com",
    },
  },

  // Additional Settings
  email: "rk3618973@gmail.com",
  phone: "+91 8400364101",
  phoneRaw: "+918400364101",
  location: "Kanpur, Uttar Pradesh, India",
  mapLink: "https://maps.google.com/?q=Kanpur,Uttar%20Pradesh,India",
  ctaHeading: "Get In Touch",
  ctaSubtext: "Have a project in mind? Let's discuss how I can help your business grow.",
  responseTime: "",
  availability: "Available for freelance projects and collaborations",
  callToAction: {
    enabled: true,
    text: "Or reach out directly via",
    linkLabel: "email or phone",
  },

  // Social Links in Contact Section
  showSocial: true,
  connectText: "Connect with me on:",
} as const;

export type ContactConfig = typeof contactConfig;
