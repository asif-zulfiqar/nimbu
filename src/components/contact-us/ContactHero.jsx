"use client";

import Image from "next/image";
import vector from "@/assets/images/vector.png";
import { useForm } from "@/lib/useForm";
import Button from "../Button";
import Field from "../Field";
import { FormFailed, ThankYou } from "../FormMessage";

const rules = {
  name: { required: "Enter your name" },
  email: { required: "Enter your email address", format: "email" },
  phone: { format: "phone" },
  company: {},
  website: { format: "website" },
  message: { required: "Tell us in a few words what you need" },
};

const fields = [
  {
    name: "name",
    label: "Name",
    placeholder: "Your name",
    autoComplete: "name",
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
  {
    name: "company",
    label: "Business name",
    placeholder: "Your business",
    autoComplete: "organization",
  },
  {
    name: "website",
    label: "Website",
    placeholder: "example.com",
    inputMode: "url",
    autoComplete: "url",
  },
  {
    name: "message",
    label: "Message",
    placeholder: "What should your app do?",
    multiline: true,
  },
];

const ContactHero = () => {
  const { field, formProps, sent, sending, failed } = useForm("contact", rules);

  return (
    <section className="on-dark w-full px-4 pb-5 md:pb-0">
      <div className="relative w-full overflow-hidden rounded-[20px] bg-night">
        <div className="absolute bottom-[-130px] left-1/2 hidden w-full -translate-x-1/2 transform md:block">
          <Image src={vector} sizes="100vw" className="mx-auto" alt="" />
        </div>
        <div className="relative mx-auto px-4 py-12 md:container md:py-20">
          <div className="grid grid-cols-1 justify-between gap-4 xl:grid-cols-2">
            <div className="max-w-[611px] space-y-[16px] md:space-y-[24px]">
              <h1 className="text-center font-dmsans text-[38px] font-[700] leading-[38px] text-white md:text-left md:text-[76px] md:font-[800] md:leading-[68.4px]">
                Tell Us About Your Business and Your App
              </h1>
              <p className="max-w-[611px] text-center font-geist text-[17.16px] font-[500] leading-[24.02px] text-muted-dark md:text-left">
                A clear plan or only a first idea: both are a good place to
                start. Write a few lines about your business, and we will tell
                you honestly what an app can do for it.
              </p>
            </div>
            <div
              id="message"
              className="scroll-mt-24 rounded-[20px] bg-gradient-to-b from-night-line/40 to-night-section to-[90%] p-px"
            >
              <div className="h-full w-full rounded-[20px] bg-night-form px-[22.36px] py-[28px] backdrop-blur-lg">
                {sent ? (
                  <ThankYou
                    title="Thank you for your message!"
                    text="The next step is a first conversation about your app."
                  />
                ) : (
                  <form {...formProps} className="space-y-4">
                    {fields.map(({ name, ...rest }) => (
                      <Field key={name} {...field(name)} {...rest} />
                    ))}
                    <div className="space-y-4">
                      <p className="font-geist text-xs text-muted-dark md:text-base">
                        Fields with a star (*) are needed. The others help us to
                        prepare a better answer.
                      </p>
                      <Button
                        type="submit"
                        disabled={sending}
                        text="Send message"
                        width="w-full"
                      />
                      {failed && <FormFailed />}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
