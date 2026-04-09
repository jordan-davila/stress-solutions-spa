'use client'

import { useState } from 'react'

interface FaqItem {
  question: string
  answer: string
}

const leftColumn: FaqItem[] = [
  {
    question: 'How do I book an appointment?',
    answer:
      'You can easily book through our online form or call us directly to reserve your spot. Walk-ins are welcome, but availability cannot be guaranteed.',
  },
  {
    question: 'Do I need to arrive earlier?',
    answer:
      'We recommend arriving about 10\u201315 minutes before your appointment to check in, unwind, and relax before your treatment begins.',
  },
  {
    question: 'Can I choose my therapist?',
    answer:
      'Yes. You may request either a male or female therapist when booking, and we\u2019ll always do our best to accommodate your preference.',
  },
]

const rightColumn: FaqItem[] = [
  {
    question: 'What if I cancel or reschedule?',
    answer:
      'Please notify us 24 hours in advance if you need to change or cancel your appointment, so we can adjust our schedule and help avoid fees.',
  },
  {
    question: 'Do you also offer gift cards?',
    answer:
      'Yes! Gift cards are available online and in-store \u2013 perfect for birthdays, holidays, special occasions, or simply treating someone you love.',
  },
  {
    question: 'Do you accept insurance or HSA?',
    answer:
      'While we do not bill insurance directly, clients can use HSA or FSA cards for qualifying massage services, depending on their plan and coverage.',
  },
]

function CaretDown({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function FaqAccordionItem({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="overflow-hidden rounded-m border border-border p-6 transition-colors hover:bg-muted">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-start justify-between gap-6 text-left"
      >
        <p className="text-body-xl text-primary">{item.question}</p>
        <CaretDown open={open} />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="mt-3 max-w-[520px] text-body-sm text-foreground-muted">{item.answer}</p>
        </div>
      </div>
    </div>
  )
}

function FaqColumn({ items }: { items: FaqItem[] }) {
  return (
    <div className="flex flex-col gap-5">
      {items.map((item) => (
        <FaqAccordionItem key={item.question} item={item} />
      ))}
    </div>
  )
}

export function Faq() {
  return (
    <section className="py-40">
      <div className="mx-auto max-w-container-max-width px-container-padding">
        <div className="flex flex-col items-center gap-10">
          {/* Section heading */}
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-eyebrow font-medium text-foreground-muted uppercase">
              Questions &amp; Answers
            </span>
            <h2 className="text-h2 text-primary">
              <span className="font-display">All You Need </span>
              <span className="font-serif italic">to Know</span>
            </h2>
          </div>

          {/* FAQ grid */}
          <div className="grid w-full grid-cols-1 gap-5 desktop:grid-cols-2">
            <FaqColumn items={leftColumn} />
            <FaqColumn items={rightColumn} />
          </div>
        </div>
      </div>
    </section>
  )
}
