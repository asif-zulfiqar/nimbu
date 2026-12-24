"use client";

import { useRef, useState } from "react";
import { submitForm } from "./submitForm";

const formats = {
  email: {
    test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
    message: "Enter an email address like name@example.com",
  },
  phone: {
    test: (value) =>
      /^\+?[\d\s().-]+$/.test(value) &&
      value.replace(/\D/g, "").length >= 7 &&
      value.replace(/\D/g, "").length <= 15,
    message: "Enter a phone number with 7 to 15 digits",
  },
  website: {
    test: (value) => /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(value),
    message: "Enter a web address like example.com",
  },
};

const check = (rule, rawValue) => {
  const value = rawValue.trim();
  if (!value) return rule.required || "";
  const format = formats[rule.format];
  return format && !format.test(value) ? format.message : "";
};

/**
 * State, checks and submit for one form.
 * `rules`: { fieldName: { required?: "message when empty", format?: string } }
 */
export const useForm = (form, rules) => {
  const names = Object.keys(rules);
  const [values, setValues] = useState(
    Object.fromEntries(names.map((name) => [name, ""]))
  );
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle, sending, sent, failed
  const formRef = useRef(null);

  const field = (name) => ({
    id: `${form}-${name}`,
    name,
    value: values[name],
    error: errors[name],
    required: Boolean(rules[name].required),
    onChange: (e) => {
      const { value } = e.target;
      setValues((old) => ({ ...old, [name]: value }));
      if (errors[name]) {
        setErrors((old) => ({ ...old, [name]: check(rules[name], value) }));
      }
    },
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = Object.fromEntries(
      names.map((name) => [name, check(rules[name], values[name])])
    );
    setErrors(found);
    const firstWrong = names.find((name) => found[name]);
    if (firstWrong) {
      formRef.current?.elements[firstWrong]?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitForm(form, values);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return {
    field,
    sent: status === "sent",
    sending: status === "sending",
    failed: status === "failed",
    formProps: { ref: formRef, onSubmit, noValidate: true },
  };
};
