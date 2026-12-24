"use client";

import { useForm } from "@/lib/useForm";
import Button from "../Button";
import Field from "../Field";
import { FormFailed, ThankYou } from "../FormMessage";

const rules = {
  name: { required: "Enter your name" },
  phone: { required: "Enter your phone number", format: "phone" },
};

const CallBackModal = ({ onClose }) => {
  const { field, formProps, sent, sending, failed } = useForm(
    "callback",
    rules
  );

  return (
    <div>
      <h2
        id="callback-title"
        className="px-[10px] pt-[20px] text-center text-[26px] font-[700] text-ink lg:pt-[40px]"
      >
        We Call You
      </h2>
      {sent ? (
        <ThankYou
          light
          title="Thank you!"
          text="The next step is a call about your app."
        />
      ) : (
        <form {...formProps}>
          <div className="space-y-5 px-[10px] py-[20px] lg:px-[80px] lg:pb-[40px]">
            <p className="text-center font-geist text-[14px] font-[400] text-muted">
              Leave your name and your number, and we take it from there.
            </p>
            <Field
              light
              {...field("name")}
              label="Name"
              placeholder="Your name"
              autoComplete="name"
            />
            <Field
              light
              {...field("phone")}
              label="Phone number"
              placeholder="Your phone number"
              type="tel"
              autoComplete="tel"
            />
            {failed && <FormFailed light />}
          </div>
          <div className="flex flex-col justify-end gap-4 lg:flex-row">
            <Button
              text="Cancel"
              variant="outline"
              weight="font-normal"
              onClick={onClose}
            />
            <Button type="submit" text="Call me" disabled={sending} />
          </div>
        </form>
      )}
    </div>
  );
};

export default CallBackModal;
