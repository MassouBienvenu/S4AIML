"use client";

import { useState } from "react";
import { Button } from "../ui/Button";
import { Input, Textarea } from "../ui/Input";
import styles from "./ContactForm.module.css";

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("https://hook.eu2.make.com/8cg99lw0qa8u5mg3mh1u21emb3h64rhn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === "success") {
    return (
      <div className={styles.successMessage}>
        <h3>Thank you for reaching out!</h3>
        <p>Your message has been successfully sent. We will get back to you shortly.</p>
        <Button variant="outline" onClick={() => setStatus("idle")} className={styles.resetButton}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.grid2}>
        <Input label="Name *" id="name" name="name" required placeholder="John Doe" />
        <Input label="Email *" id="email" name="email" type="email" required placeholder="john@company.com" />
      </div>
      <div className={styles.grid2}>
        <Input label="Phone" id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" />
        <Input label="Company" id="company" name="company" placeholder="Acme Corp" />
      </div>
      <Input label="Subject *" id="subject" name="subject" required placeholder="How can we help?" />
      <Textarea label="Message *" id="message" name="message" required placeholder="Please provide details about your project or inquiry..." />
      
      {status === "error" && (
        <div className={styles.errorMessage}>
          There was a problem sending your message. Please try again.
        </div>
      )}

      <Button type="submit" size="lg" isLoading={isSubmitting} className={styles.submitButton}>
        Send Message
      </Button>
    </form>
  );
};
