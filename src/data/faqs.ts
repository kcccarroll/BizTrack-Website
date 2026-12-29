import { priceSentence } from './pricing';
export type Faq = { q: string; a: string; topic: 'Product' | 'Using both services' | 'Migration and integrations' | 'Pricing and access' | 'Compliance and security' };
export const faqs: Faq[] = [
  { topic: 'Product', q: 'What is BizTrack?', a: 'BizTrack is two CRMs under one login: one for credit repair and one for business funding. Each has its own menu, clients and numbers, and you switch between them in one click.' },
  { topic: 'Product', q: 'Can I start using it today?', a: 'Almost. The CRM is built and our own team is using it now. We open accounts to other companies after final security testing is finished.' },
  { topic: 'Product', q: 'What is BizTrack AI?', a: 'It is true AI, not just a buzzword: a real AI chat inside every account, for both credit repair and business funding. It can write emails, answer questions, read documents you attach, search the web and create images. It only sees what you type or attach, and a person on your team should always check its work.' },
  { topic: 'Product', q: 'Do you repair credit or arrange funding?', a: 'We do not repair credit. We make software for the companies that do. Business funding is offered through Bolt Funding, our sister company.' },
  { topic: 'Product', q: 'Can we add our own brand?', a: 'Yes, with WhiteLabel. Your own name and logo show in place of ours. WhiteLabel is by appointment only, so schedule a meeting with us to get started.' },
  { topic: 'Using both services', q: 'Do I need to use both CRMs?', a: 'No. You can run only credit repair or only business funding. If you add the other one later, your clients and records stay where they are.' },
  { topic: 'Using both services', q: 'Are the two businesses kept separate?', a: 'Yes. Each side has its own leads, clients, tasks, money and reports. The dashboard can show one side at a time, or both together with a breakdown of each.' },
  { topic: 'Using both services', q: 'What if a client needs both services?', a: 'You add them once. They show on both sides, with separate steps, tasks and invoices for each service, so nothing gets typed twice.' },
  { topic: 'Using both services', q: 'Can I choose what each employee sees?', a: 'Yes. Every person has their own login and a role. For example, a funding specialist does not see credit reports or disputes unless you allow it.' },
  { topic: 'Migration and integrations', q: 'Can I bring my clients from another system?', a: 'Yes. Save your list as a spreadsheet, and the CRM checks it, skips anyone already there and adds the rest as leads. You then turn current clients into clients. Documents and report history are added by hand.' },
  { topic: 'Migration and integrations', q: 'What does it connect to?', a: 'The CRM can send leads in from tools like Zapier, and tell your other programs when something happens, such as a new client or a funded deal. Texting, card payments, credit report import and mailing services are not connected yet.' },
  { topic: 'Migration and integrations', q: 'Can my website send leads into the CRM?', a: 'Yes. You build a web form in the CRM and share its link. Each person who fills it out becomes a lead right away.' },
  { topic: 'Pricing and access', q: 'How much does it cost?', a: `${priceSentence}. WhiteLabel is by appointment only. Every plan includes both CRMs. The plans differ in how many logins, leads, clients and AI agents you get.` },
  { topic: 'Pricing and access', q: 'Will I be charged when I sign up?', a: 'No. You choose a plan when you enroll, and there is nothing to pay that day. We will confirm your plan and price before your first payment.' },
  { topic: 'Pricing and access', q: 'How do AI credits work?', a: 'BizTrack AI runs on credits. Short messages use only a few, while images and long documents use more. Your company can see its balance and set a monthly limit for each person.' },
  { topic: 'Pricing and access', q: 'Is there help getting started?', a: 'Yes. Your dashboard shows simple steps to set up your company, team, prices and first clients, and checks each one off as you finish. You can also call us at (800) 674-9027.' },
  { topic: 'Compliance and security', q: 'How is my data protected?', a: 'Each company’s records are kept apart in the database. Social Security numbers and documents are encrypted, and each person sees only what their role allows. You can also turn on a login code from your phone.' },
  { topic: 'Compliance and security', q: 'Is BizTrack certified for security?', a: 'Not at this time. An independent security test comes before we open accounts to other companies.' },
  { topic: 'Compliance and security', q: 'Does the software make my company compliant?', a: 'No software can do that. BizTrack helps with good habits, like recording client consent and confirming credit repair work is finished before it is billed. Your company is still responsible for following the law.' },
  { topic: 'Compliance and security', q: 'Do you guarantee better credit or funding approval?', a: 'No, and no software provider should. Credit bureaus and lenders make their own decisions.' },
];

/** The two boxes on the FAQ's page. */
type QA = Pick<Faq, 'q' | 'a'>;
export const serviceFaqs: Record<'credit' | 'funding', QA[]> = {
  credit: [
    { q: 'Can I compare all three bureaus?', a: 'Yes. Equifax, Experian and TransUnion appear side by side, so differences are easy to spot. Today your team enters the report by hand. Automatic import is planned.' },
    { q: 'Who approves dispute letters?', a: 'A person on your team. The CRM fills in the letters from the items and reasons you choose, and a round is not marked as sent until someone approves it.' },
    { q: 'How do letters get mailed?', a: 'You print the approved letters and mail them from your office. The CRM records the date and reminds you when to check for answers. A mailing service is planned.' },
    { q: 'Can clients follow their progress?', a: 'Yes. Clients log in to their own portal to see their dispute rounds and scores, sign agreements, send documents and message you.' },
  ],
  funding: [
    { q: 'What types of funding can I manage?', a: 'Lines of credit, term loans, SBA loans, equipment financing, invoice financing, revenue based financing, commercial real estate and more.' },
    { q: 'Can I compare lender offers?', a: 'Yes. Record each offer on the deal and see them side by side before your client decides. The CRM also keeps your lenders and their rules in one place.' },
    { q: 'How do clients send their documents?', a: 'You send a private link that lists what you need. They upload from a phone or computer, and you accept each file or ask for a better copy.' },
    { q: 'Can I track what I owe my affiliates?', a: 'Yes. Set how each affiliate is paid, and the CRM works out their commission. Affiliates have their own login to see the people they referred and what they earned.' },
  ],
};

/** Extra answers for the website chat's AI. They show only on /chat-answers/, which the chat tool reads. */
export const chatFaqs: QA[] = [
  { q: 'How do I contact a person?', a: 'Call us at (800) 674-9027, or leave your name, email and phone number in this chat and our team will reach out.' },
  { q: 'Where are you located?', a: 'Our office is at 2835 Zelda Road Ste 2, Montgomery, AL 36106.' },
  { q: 'How do I log in?', a: 'Go to https://app.biztrack.com/login and enter your email and password. If you forgot your password, call us at (800) 674-9027.' },
  { q: 'How do I sign up or create an account?', a: 'Choose Get Started on our website at https://www.biztrack.com/get-started/. You answer a few short steps about you, your business and your plan. There is nothing to pay that day.' },
  { q: 'Is BizTrack the same as Finezo or CredTech?', a: 'Yes. BizTrack is the new name for CredTech, which was also called Finezo for a short time. It is the same product.' },
  { q: 'Can you give me legal or credit advice?', a: 'No. BizTrack is software for credit repair and business funding companies. We do not give legal, credit, tax or lending advice.' },
];
