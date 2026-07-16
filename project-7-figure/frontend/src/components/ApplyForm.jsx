import React, { useState } from 'react';
import { ArrowRight, Mail, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const fields = [
  { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'SURYA' },
  { name: 'contact', label: 'Contact Number', type: 'tel', placeholder: '+91 90000 00000' },
  { name: 'email', label: 'Email ID', type: 'email', placeholder: 'surya@email.com' },
   {
    name: "native",
    label: "Native",
    type: "text",
    placeholder: "Coimbatore",
  },
  {
    name: "state",
    label: "State",
    type: "text",
    placeholder: "TamilNadu",
  },
  { name: 'degree', label: 'Degree & Graduation Year', type: 'text', placeholder: 'BE CSE, 2023' },
  { name: 'company', label: 'Current Company', type: 'text', placeholder: 'Company name' },
  { name: 'ctc', label: 'Current CTC (Fixed + Variable)', type: 'text', placeholder: '₹8 LPA' },
  { name: 'role', label: 'Current Role / Domain', type: 'text', placeholder: 'Backend Engineer' },
  { name: 'experience', label: 'Total Experience', type: 'text', placeholder: '4 years' },
  { name: 'notice', label: 'Notice Period', type: 'text', placeholder: '60 days' },
];

export default function ApplyForm() {
  const { toast } = useToast();

  const [data, setData] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!data.fullName || !data.email || !data.contact) {
      toast({
        title: 'Please complete the essentials',
        description: 'Name, Email and Contact Number are required.',
      });
      return;
    }

    try {
      const prev = JSON.parse(localStorage.getItem('p7f_applications') || '[]');

      prev.push({
        ...data,
        submittedAt: new Date().toISOString(),
      });

      localStorage.setItem('p7f_applications', JSON.stringify(prev));
    } catch (_) {}

    setSubmitted(true);

    toast({
      title: 'Application received',
      description: 'Our team will review your application shortly.',
    });
  };

  return (
    <section
      id="apply"
      className="relative py-28 bg-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}

        <div className="max-w-3xl mx-auto text-center">
          <p className="uppercase tracking-[0.35em] text-xs text-rose-600">
            Apply for Project 7 Figure
          </p>

          <h2 className="mt-5 font-serif text-5xl md:text-7xl leading-tight text-gray-900">
            Step into the <span className="italic text-rose-700">next chapter.</span>
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            Applications are reviewed selectively. Only candidates who meet the
            eligibility criteria and demonstrate genuine commitment will be
            contacted.
          </p>
        </div>

        {submitted ? (
          <div className="max-w-2xl mx-auto mt-14 rounded-3xl border border-gray-200 bg-white shadow-xl p-14 text-center">

            <CheckCircle2 className="mx-auto w-14 h-14 text-green-600" />

            <h3 className="mt-5 text-4xl font-serif text-gray-900">
              Application Received
            </h3>

            <p className="mt-4 text-gray-600">
              Thank you{' '}
              <strong>{data.fullName?.split(' ')[0]}</strong>.
              <br />
              Our admissions team will review your application and reach out
              within 48 hours.
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-16 bg-white border border-gray-200 rounded-[30px] shadow-xl p-8 md:p-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">

              {fields.map((field) => (
                <div key={field.name}>
                  <label className="block uppercase tracking-[0.2em] text-xs text-gray-500 mb-3">
                    {field.label}
                  </label>

                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    onChange={onChange}
                    className="w-full rounded-xl border border-gray-200 px-5 py-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition"
                  />
                </div>
              ))}

              <div className="md:col-span-2">
                <label className="block uppercase tracking-[0.2em] text-xs text-gray-500 mb-3">
                  Career Gap Details (if applicable)
                </label>

                <textarea
                  rows={4}
                  name="gap"
                  placeholder="Briefly describe any career gap..."
                  onChange={onChange}
                  className="w-full rounded-xl border border-gray-200 px-5 py-4 text-gray-900 placeholder:text-gray-400 resize-none focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition"
                />
              </div>

            </div>

            <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6">

              <a
                href="mailto:the7figure.careers@gmail.com"
                className="flex items-center gap-2 text-gray-600 hover:text-rose-600 transition"
              >
                <Mail className="w-5 h-5" />
                the7figure.careers@gmail.com
              </a>

              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-rose-600 to-red-700 text-white px-8 py-4 font-medium shadow-lg hover:scale-105 hover:shadow-xl transition-all"
              >
                Submit Application

                <ArrowRight className="w-5 h-5" />
              </button>

            </div>

          </form>
        )}
      </div>
    </section>
  );
}