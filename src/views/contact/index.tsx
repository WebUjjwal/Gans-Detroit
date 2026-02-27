"use client";

import Button from "../../components/Button/Button";

type Props = {};

const ContactUI = (props: Props) => {
  return (
    <div className="_container pt-6 md:pt-14 pb-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center justify-center gap-4">
          <h2 className="h2 text-center">Get In Touch</h2>
          <p className="p text-center">
            We deliver premium cannabis crafted with care and rooted in
            Detroit’s spirit. Explore our collection and experience the
            difference.
          </p>
          <div className="w-full space-y-6">
            <div className="flex flex-col gap-1">
              <label className="p">Name</label>
              <input
                type="text"
                className="border border-gray-300 rounded-full py-1 md:py-2 px-3 placeholder:text-gray-200"
                placeholder="Jhonson Smith"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="p">Email</label>
              <input
                type="email"
                className="border border-gray-300 rounded-full py-1 md:py-2 px-3 placeholder:text-gray-200"
                placeholder="contract@gansinfo.com"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="p">Subject</label>
              <input
                type="text"
                className="border border-gray-300 rounded-full py-1 md:py-2 px-3 placeholder:text-gray-200"
                placeholder="Write a subject"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="p">Your message</label>
              <textarea
                className="border border-gray-300 rounded-md py-1 md:py-2 px-3 placeholder:text-gray-200 resize-none min-h-[155px]"
                placeholder="Write text here ..."
              />
            </div>
            <Button >Send message</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUI;
