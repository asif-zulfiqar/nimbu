"use client";

import { useForm } from "@/lib/useForm";
import Button from "../Button";
import Field from "../Field";
import { FormFailed, ThankYou } from "../FormMessage";

const rules = {
  firstName: { required: "Enter your first name" },
  lastName: { required: "Enter your last name" },
  email: { required: "Enter your email address", format: "email" },
  phone: { required: "Enter your phone number", format: "phone" },
};

const fields = [
  {
    name: "firstName",
    label: "First name",
    placeholder: "Your first name",
    autoComplete: "given-name",
  },
  {
    name: "lastName",
    label: "Last name",
    placeholder: "Your last name",
    autoComplete: "family-name",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "name@example.com",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone number",
    placeholder: "Your phone number",
    type: "tel",
    autoComplete: "tel",
  },
];

const HomeForm = () => {
  const { field, formProps, sent, sending, failed } = useForm("order", rules);

  return (
    <div className="relative z-10 rounded-[30px] bg-gradient-to-b from-night-line/40 to-night-section to-[90%] p-px">
      <div className="rounded-[30px] bg-night-card px-4 py-4 md:px-8 md:py-[40px]">
        {sent ? (
          <ThankYou
            title="Thank you!"
            text="The next step is a first conversation about your app."
          />
        ) : (
          <form
            {...formProps}
            className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10"
          >
            {fields.map(({ name, ...rest }) => (
              <div className="md:col-span-6" key={name}>
                <Field {...field(name)} {...rest} />
              </div>
            ))}
            <p className="font-geist text-xs text-muted-dark md:col-span-12 md:text-lg">
              We need all four fields (*) to plan the first conversation with
              you.
            </p>
            <div className="grid place-items-center gap-4 md:col-span-12">
              <Button
                type="submit"
                disabled={sending}
                text="Start now"
                width="w-full sm:w-[164px]"
                textSize="text-base md:text-[22px]"
                weight="font-medium"
                height="h-[48px] md:h-[66px]"
              />
              {failed && <FormFailed />}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default HomeForm;
