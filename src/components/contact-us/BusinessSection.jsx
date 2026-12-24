"use client";

import { MessageIcon } from "@/assets/icons";
import { useForm } from "@/lib/useForm";
import Button from "../Button";
import Field from "../Field";
import { FormFailed, ThankYou } from "../FormMessage";

const rules = {
  email: { required: "Enter your email address", format: "email" },
};

const BusinessSection = () => {
  const { field, formProps, sent, sending, failed } = useForm("call", rules);

  return (
    <section id="call" className="scroll-mt-20 bg-surface-tint">
      <div className="mx-auto px-4 py-[64px] md:container md:py-[120px]">
        <div className="mx-auto max-w-[672px] space-y-[16px] text-center">
          <h2 className="font-dmsans text-[36px] font-extrabold leading-none text-ink md:text-[48px]">
            Shall we talk about your app this week?
          </h2>
          <p className="font-geist text-xl text-muted">
            Leave your email address and choose a time for a first call with us.
          </p>
          {sent ? (
            <ThankYou
              light
              title="Thank you!"
              text="The next step is a time that suits us both."
            />
          ) : (
            <form {...formProps}>
              <div className="mt-8 flex w-full flex-col items-start justify-center gap-4 lg:flex-row">
                <div className="w-full lg:w-[300px]">
                  <Field
                    light
                    small
                    hideLabel
                    {...field("email")}
                    label="Email"
                    placeholder="Enter your email"
                    type="email"
                    autoComplete="email"
                    icon={<MessageIcon />}
                    height="h-[48px] md:h-[52px]"
                  />
                </div>
                <Button
                  type="submit"
                  text="Plan a call"
                  disabled={sending}
                  height="h-[48px] md:h-[52px]"
                  width="w-full lg:w-fit"
                />
              </div>
              {failed && <FormFailed light />}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default BusinessSection;
