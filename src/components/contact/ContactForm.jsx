import { useState } from "react";
import { buildContactMail, firstBlank, mailAsText, openEmailApp } from "../../lib/contact";
import CopyButton from "../ui/CopyButton";
import Icon from "../ui/Icon";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Your Email", type: "email", autoComplete: "email", required: true },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
  { name: "message", label: "Your Message", rows: 5, required: true },
];

const REQUIRED_NAMES = FIELDS.filter((field) => field.required).map((field) => field.name);

/* The browser takes a few spaces for an answer. This does not. Returns whether it complained. */
function complainAboutBlank(formElement, form) {
  const blank = firstBlank(form, REQUIRED_NAMES);
  if (!blank) return false;
  const box = formElement.elements[blank];
  box.setCustomValidity("Please fill out this field.");
  box.reportValidity();
  return true;
}

/* A label and its box. A field with rows is a text area. */
const Field = ({ name, label, ...control }) => {
  const Control = control.rows ? "textarea" : "input";
  const id = `contact-${name}`;

  return (
    <div className={`field field-${name}`}>
      <label htmlFor={id}>
        {label}
        {!control.required && <span className="field-optional"> (optional)</span>}
      </label>
      <Control id={id} name={name} {...control} />
    </div>
  );
};

/* Shown once the email app was asked to open. Nothing on this page can tell whether it
   did, so the message stays here, ready to copy. */
const Handover = ({ mail }) => (
  <div className="form-handover">
    <p>
      <strong>Opening your email app.</strong> If nothing opened, copy the message and send it to{" "}
      {mail.to} from any email account.
    </p>
    <CopyButton text={mailAsText(mail)} label="Copy message" />
  </div>
);

/* Writes an email in the visitor's own email app. The site has no server to send from. */
export default function ContactForm({ to }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [mail, setMail] = useState(null);

  const updateField = (event) => {
    event.target.setCustomValidity("");
    setForm({ ...form, [event.target.name]: event.target.value });
    setMail(null);
  };

  const sendViaEmail = (event) => {
    event.preventDefault();
    if (complainAboutBlank(event.currentTarget, form)) return;
    const nextMail = buildContactMail(to, form);
    setMail(nextMail);
    openEmailApp(nextMail);
  };

  return (
    <form className="contact-form" onSubmit={sendViaEmail}>
      {FIELDS.map((field) => (
        <Field key={field.name} {...field} value={form[field.name]} onChange={updateField} />
      ))}
      <div className="form-end">
        <button type="submit" className="btn btn-cream" aria-describedby="contact-how">
          Send via Email <Icon name="send" size={16} />
        </button>
        <p id="contact-how">This opens your email app with the message filled in, addressed to {to}.</p>
        <div role="status">{mail && <Handover mail={mail} />}</div>
      </div>
    </form>
  );
}
