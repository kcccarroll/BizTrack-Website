import { priceSentence } from './pricing';
export type Faq = { q: string; a: string; topic: 'Product' | 'Using both services' | 'Migration and integrations' | 'Pricing and access' | 'Compliance and security'; home?: boolean };
export const faqs: Faq[] = [
  { topic: 'Product', home: true, q: 'Is the platform available today?', a: 'Not yet. The platform is in development, and this website describes what we plan to build. Capabilities are labeled as planned until they are live. Register for early access and we will contact you when there is something to try.' },
  { topic: 'Product', q: 'Are the screens on this website real?', a: 'They are illustrative previews made with sample people, companies and figures. They show how we intend the product to work. The finished software will differ in places.' },
  { topic: 'Product', q: 'Do you repair credit or arrange funding?', a: 'We do not repair credit. We make software for the companies that do. Business funding is offered through Bolt Funding, our sister company under the same ownership.' },
  { topic: 'Product', home: true, q: 'What will the AI do, and what will it not do?', a: 'It is planned to read documents, prepare drafts, summarize conversations and suggest next steps. It will not send a dispute, submit an application or make a funding decision by itself. A person on your team reviews and approves those actions.' },
  { topic: 'Product', home: true, q: 'Can we put our own brand on it?', a: 'Yes, that is the plan. Client portals, partner portals, forms, emails and documents are designed to carry your logo, colors and domain. Branded mobile apps are a later step.' },
  { topic: 'Using both services', home: true, q: 'Do I need to use both CRMs?', a: 'No. Each is designed to work as a complete product. You can run only credit repair or only business funding, and turn on the other when you are ready. Existing client records stay where they are.' },
  { topic: 'Using both services', q: 'What does one client record mean in practice?', a: 'A person or business is entered once. Each service they enroll in has its own stage, tasks and staff, while contact details and communication history are shared. Sensitive documents are shared only when the client has authorized it.' },
  { topic: 'Using both services', q: 'Can funding staff see credit reports?', a: 'Only if you allow it and the client has authorized it for that purpose. Permissions are planned by role, and a report obtained for one purpose is not treated as available for another.' },
  { topic: 'Migration and integrations', home: true, q: 'Can you move our data from another system?', a: 'Migration assistance is planned for clients, notes, statuses, documents and report history. What can move depends on what your current provider lets you export. Tell us which system you use when you register, so we can plan for it.' },
  { topic: 'Migration and integrations', home: true, q: 'Which integrations will be available?', a: 'We are planning connections for email, text messaging, calling, payments, credit monitoring, print and mail, accounting and calendars. No outside partnerships have been announced. We will name a provider here once its integration works.' },
  { topic: 'Migration and integrations', q: 'Will there be an API?', a: 'API access and webhooks are on the roadmap, with controls over who can create and use keys.' },
  { topic: 'Pricing and access', home: true, q: 'How much will it cost?', a: `${priceSentence}. You will not be charged when you enroll. We will confirm what your plan includes before your first payment.` },
  { topic: 'Pricing and access', home: true, q: 'What happens after I click Get started?', a: 'You answer a few short steps about yourself, your business, the services you offer and your plan, then check it all on one screen. There is nothing to pay today. We will email you when your account is ready to open.' },
  { topic: 'Pricing and access', q: 'What does onboarding look like?', a: 'We expect to help with account setup, brand settings, staff roles, data import and a first workflow. The details will be confirmed before launch.' },
  { topic: 'Compliance and security', q: 'Does the software make my company compliant?', a: 'No software can do that. It is designed to support good practice, for example by holding an invoice until work is complete or keeping a record of consent. Your company remains responsible for following federal and state law, with advice from your own counsel.' },
  { topic: 'Compliance and security', q: 'Is the platform certified for security?', a: 'No. It is in development and has no certification or independent audit. Our security page lists the controls we are designing for.' },
  { topic: 'Compliance and security', q: 'Do you guarantee credit improvements or funding approvals?', a: 'No, and neither should any software provider. Bureaus, furnishers and funding providers make their own decisions.' },
];

/** The three boxes on the FAQ's page. Funding is adapted from the Bolt FAQ, Rent Report from rentreport.com. */
type QA = Pick<Faq, 'q' | 'a'>;
export const serviceFaqs: Record<'credit' | 'funding' | 'rent', QA[]> = {
  credit: [
    { q: 'Can I compare all three bureaus?', a: 'Yes. Credit reports are designed to show Equifax, Experian and TransUnion side by side, with the differences highlighted.' },
    { q: 'Who approves dispute letters?', a: 'A person on your team. The AI can prepare a draft from the report and the evidence, but nothing is mailed until a reviewer approves it.' },
    { q: 'How do letters get mailed?', a: 'You will be able to print them at your office or send a batch through a print and mail partner, with delivery tracked on the client file.' },
    { q: 'Can clients follow their progress?', a: 'Yes. The client portal is designed to show each round, the letters to approve and what you still need from them, under your own brand.' },
  ],
  funding: [
    { q: 'How do I become a partner?', a: 'Complete a brief application about your company, industry specialty and funding objective. The Bolt Funding team reviews it, and if you are approved you are invited to set up your Partner Portal.' },
    { q: 'What types of funding are offered?', a: 'Through Bolt Funding, our sister company: startup funding, business HELOCs, term loans, lines of credit, SBA loans, revenue-based funding, invoice factoring and merchant cash advances.' },
    { q: 'How will I know what is happening with my deals?', a: 'Your Partner Portal shows the status and notes on every deal. You and your client also get emails and texts as the deal moves forward.' },
    { q: 'How do partners earn?', a: 'Partners earn a commission when an application becomes a funded deal. The amount varies with the program, the lender and other factors.' },
  ],
  rent: [
    { q: 'How do I become a RentReport partner?', a: 'Apply through the Become a Partner button on our Rent Report page. RentReport is our sister company. Once you are a partner, you get a Partner Backoffice and your own enrollment link.' },
    { q: 'How do I earn?', a: 'You earn on every qualifying enrollment that comes through your personal link.' },
    { q: 'What do I have to do for each client?', a: 'Share your link. RentReport handles enrollment, rent verification and monthly reporting from there.' },
    { q: 'What can I tell my clients?', a: 'Enrolling does not cause a hard inquiry, up to 24 months of eligible past rent can be reported, and in most cases their landlord does not need to participate. Results vary, so never promise a score increase.' },
  ],
};
