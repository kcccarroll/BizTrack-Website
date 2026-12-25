/**
 * Feature highlights: small, specific cards grouped by area.
 * Shown together on /features/, and by area on each feature page.
 * Format per line: Title | one sentence | bullet; bullet; bullet; bullet
 */
import type { MockName } from './types';
export type Highlight = { title: string; text: string; points: string[] };
export type Area = { id: string; name: string; href: string; mock: MockName; line: string; items: Highlight[] };

const area = (id: string, name: string, href: string, mock: MockName, line: string, rows: string): Area => ({
  id, name, href, mock, line,
  items: rows.trim().split('\n').map((r) => { const [title, text, pts] = r.split('|').map((x) => x.trim()); return { title, text, points: pts.split(';').map((x) => x.trim()) }; }),
});

export const areas: Area[] = [
  area('leads', 'Leads', '/features/lead-management/', 'leads', 'Catch every inquiry and get it to the right person.', `
Lead dashboard | See who is new, who is waiting and who went quiet. | Sort by score or last contact; Filter by service; Owner on every lead; Waiting-time alerts
Lead scoring | Put the most promising calls at the top, with the reasons shown. | Rules you set; Separate scores per service; Reasons in plain words; Triggers for follow-up
Automatic assignment | New leads find an owner without a meeting. | By service or location; By language; By workload; Backup when someone is away
Booking links | Let people choose a time from your website or an email. | Your colors; Link or website embed; Reminders; One link per team member
Source tracking | Know which ads, partners and pages bring clients. | Partner links; Campaign tags; Conversion by source; Cost notes
One-step conversion | Turn a lead into a client without typing it again. | One service or both; History carried over; Onboarding starts; Duplicate check`),
  area('clients', 'Clients', '/features/client-management/', 'file', 'One screen for everything you know about a client.', `
Client file | Contact details, services, documents and messages in one place. | People and businesses; Both services; Open tasks; Full timeline
Stage tracker | See how far along each client is, at a glance. | Your own stage names; Different path per service; Stuck-client alerts; Shown in the portal
Document checklist | Know what is in and what is missing. | Required by service; Expiry dates; Request with one click; Stops asking when received
Notes and tasks | Keep the team in step without extra meetings. | Assign to anyone; Due dates; Mentions; Private notes
Quick view | Check a client from the list without leaving the page. | Status and scores; Last message; Next step; Missing items
Search and saved lists | Find any client, business or file fast. | Search everything; Filters you can save; Tags and custom fields; Bulk updates`),
  area('unified', 'Both services', '/unified-crm/', 'dashboard', 'The part you will not get from two separate systems.', `
One client record | A client in both services is still one person. | No duplicate entry; Shared contact details; Separate workflows; One history
Funding readiness | Get a prompt when a client meets milestones you set. | Your own criteria; Staff prompt only; No promise of approval; Easy to adjust
Consent controls | Share a document only when the client has agreed. | Purpose recorded; Date and signature; Limits by role; Withdraw at any time
Cross-service referrals | Pass a client between teams and see what happened. | Both directions; Status visible; Credit for the referral; Notes included`),
  area('reports', 'Credit reports', '/features/credit-report-management/', 'reports', 'Read three reports as if they were one.', `
Report import | Bring in three-bureau reports without retyping. | Connected monitoring services; Manual upload; Every report stored; Client permission recorded
Bureau comparison | See one account the way each bureau reports it. | Differences highlighted; Line by line; Open the original; Notes on any field
Old against new | Compare this month with last month. | Changes marked; New and removed items; Items needing a manual check; Dates kept
First analysis report | Give a new client a clear picture at the first meeting. | Your branding; Accounts by type; Utilization; Points to discuss
Score history | Follow scores without mixing different models. | Model and bureau labeled; Trend over time; Manual entry; Shown in the portal
Progress reports | Show clients what changed since last time. | Confirmed changes only; Send by email or text; Your logo; Saved to the file`),
  area('disputes', 'Disputes', '/features/dispute-management/', 'disputes', 'Rounds, reasons and evidence that stay together.', `
Dispute from the report | Mark an item while you are looking at it. | Reason and instruction; Bureau or furnisher; Several items at once; Evidence prompt
Round management | Know what was sent, when and what came back. | Up to date by item; History by round; Response windows; Next round prepared
Letter library | Start from templates your company has approved. | Bureau letters; Creditor letters; Freeze requests; Your own versions
AI letter drafts | Begin with a draft built from the facts on file. | Sources marked; Edit any line; Reviewer approval; No invented claims
Metro 2 checks | Spot reporting fields that do not line up. | Field by field; Plain explanations; Report excerpts in letters; A prompt to check, not proof
Evidence locker | Keep the proof with the item it supports. | Statements and letters; ID enclosed when needed; What was sent, and when; Easy to retrieve
Creditor directory | Stop looking up the same address twice. | Creditors and furnishers; Add your own; Address checks; Notes per company
Bulk processing | Prepare many letters, then check them in one pass. | By client or bureau; Exceptions held back; Batch approval; Batch history`),
  area('mailing', 'Print and mail', '/features/printing-and-mailing/', 'mailing', 'Letters out the door without a trip to the post office.', `
Built-in mailing | Send approved letters from the screen you are on. | First class; Certified; Black and white or color; Through a mail partner
Tracking | See where a letter is from the client file. | Delivery date saved; Follow-up set for you; Returned mail flagged; Visible in the portal
Print at your office | Prefer your own printer? One file does it. | Letters in order; Envelopes; Enclosures added; Page counts
Faxing | Send by fax where it is accepted. | From the same screen; Confirmation saved; Cost shown; Resend
Mailing budget | Keep postage under control. | Cost per client; Spending limits; Low balance alerts; Reports by date`),
  area('applications', 'Funding applications', '/features/funding-applications/', 'application', 'Complete files, collected once.', `
Digital application | Applicants fill it in once, on any device. | Save and return; Several owners; Your branding; E-signature
Business profiles | Keep each company’s details ready for next time. | Entity and ownership; Revenue and time in business; Several businesses per client; Past applications
Document collection | Ask for exactly what the program needs. | Lists by program; Phone photo upload; Missing pages flagged; Secure storage
Missing-item reminders | Reminders that name the document and then stop. | Text and email; Business hours; Escalates to a call task; Stops on receipt
Program workflows | A different path for each type of funding. | Lines of credit; Term loans and SBA; Equipment and factoring; Your own types`),
  area('deals', 'Deals and offers', '/features/funding-deal-management/', 'deals', 'Every submission, offer and commission in view.', `
Deal board | Move deals by stage and spot the ones that are stuck. | Board or table; Your own stages; Value by stage; Owner on every card
Provider database | Keep criteria, contacts and guidelines in one place. | Program requirements; Submission checklist; Contacts and notes; Response history
Program matching | Compare a file with each provider’s written criteria. | What fits; What is missing; Broker decides; Not an approval
Multiple submissions | Send one deal to several providers without losing track. | Separate status each; Questions kept apart; Declines with reasons; Resubmit
Offer comparison | Put different offers in the same terms. | Payment and term; Guarantees and expiry; Share with the client; Record the choice
Commissions | Know what is due, to whom and when. | Splits; Partner share; Paid or pending; Statements
Renewals | Go back to funded clients at the right moment. | Date or milestone; Task for the owner; Earlier documents ready; Renewal pipeline`),
  area('messages', 'Messages', '/features/communications-center/', 'inbox', 'Every channel in one conversation.', `
Shared inbox | The whole team sees the same conversation. | Assign a thread; Internal comments; Unanswered filter; Both services
Two-way texting | Text clients from a business number. | Templates; Consent on file; Quiet hours; Opt-outs respected
Email sync | Use the Gmail or Outlook account you already have. | Sent mail saved; Signatures; Several addresses; Templates
Calls | See who called and what was said. | Call history; Notes; Follow-up tasks; Summary after the call
Portal messages | Private messages that do not depend on phone carriers. | Alerts by email; Attachments; Read status; Works on phones
Conversation summaries | Catch up on a long thread in a few lines. | What was promised; Open questions; Suggested task; Edit before saving`),
  area('portals', 'Client portals', '/features/client-portals/', 'portals', 'Fewer “any update?” calls.', `
Credit repair portal | Clients follow each round without calling. | Dispute status; Report and score history; Letters to approve; Next step
Funding portal | Applicants see what is missing and what is next. | Application status; Uploads; Offers side by side; Messages
Agreements and signing | Get paperwork signed from a phone. | Draw or type; Copy sent to the client; Version kept; Reminders
Billing page | Clients can see and pay what they owe. | Invoices; Update a card; Receipts; Failed payment notice
Learning library | Answer common questions with your own content. | Articles and video; By service; Sent by workflow; You choose what shows
Mobile apps | Branded apps are planned as a later step. | Push alerts; Camera uploads; Your logo; Subject to app store approval`),
  area('affiliates', 'Affiliates', '/features/affiliate-management/', 'affiliates', 'Partners who always know where they stand.', `
Partner portal | Partners check referral status themselves. | Your branding; Limited view; Payout history; Messages
Tracking links | Credit the right partner every time. | Link per partner; Web form per partner; Manual entry; Source kept on the client
Commission rules | Pay each partner the way you agreed. | Flat or percentage; By service; By location; Pause a rule
Payout reports | Close the month without a spreadsheet. | Owed and paid; Approval step; Export; Partner statements`),
  area('billing', 'Billing', '/features/billing-and-payments/', 'billing', 'Charges that follow the work.', `
Invoices | One-off or scheduled, with your branding. | Recurring; Set start and end; Pay in the portal; Receipts
Work-first billing rules | Hold a charge until the work is recorded as done. | Rules by service; Rules by state; Override with a reason; Full history
Cards and ACH | Take payment through your processor. | Several cards on file; ACH; More than one processor; Client updates own card
Failed payment recovery | Fix a declined card without an awkward call. | Retry schedule; Polite message; Task for staff; Pause service
Refunds and chargebacks | Keep the record next to the client. | Reason; Documents; Status; Effect on commission`),
  area('reporting', 'Reporting', '/features/analytics-and-reporting/', 'analytics', 'Numbers you can act on this week.', `
Owner dashboard | The whole business on one page. | Revenue by service; Active clients; Pipeline value; Items overdue
Credit repair results | See how the work is going, round by round. | Letters sent; Response times; Confirmed changes; Retention
Funding results | Follow volume from application to funded. | Applications; Approval rate; Average deal size; Commission
Team performance | Know who is stretched and who can take more. | Workload; Follow-up speed; Conversions; Commission
Custom reports | Build a view once and have it sent to you. | Choose fields; Schedule by email; Export; Share by role`),
  area('automation', 'Automation', '/automation/', 'workflow', 'Routine steps that take care of themselves.', `
Visual builder | Draw the workflow instead of writing code. | Triggers; Conditions; Waits; Branches
Campaigns | Welcome, educate and follow up on a schedule. | Text and email; Several steps; Stops on reply; By service
Ready-made workflows | Start from a template and change what you like. | Client onboarding; Document chasing; Offer expiry; Win-back
Test mode | Try it on a sample client first. | Nothing sent; Step by step; Fix and rerun; Publish when ready
Run history | See what ran, for whom and what failed. | By client; By workflow; Error alerts; Retry
Webhooks and API | Connect the other systems you rely on. | Send events; Receive data; Automation tool connectors; Key controls`),
  area('ai', 'AI assistant', '/ai/', 'assistant', 'Help with reading, sorting and first drafts.', `
Ask your business | Type a question and get an answer from your records. | Plain language; Records shown; Turn into tasks; Limited by role
Report reading | Get a list of items worth a closer look. | Differences between bureaus; Missing dates; Possible duplicates; You decide
Document sorting | Uploads land in the right place. | Type recognized; Missing pages; Wrong month; Correct with one click
Client updates | Draft the message you write ten times a day. | From the latest activity; Your tone; Edit first; Send or schedule
Suggested next steps | See what to do next, and why. | Reason given; Accept or dismiss; Due date; Learns from your choices`),
  area('forms', 'Forms and signing', '/features/forms-and-e-signatures/', 'forms', 'Paperwork that files itself.', `
Form builder | Build intake and application forms without a developer. | Unlimited questions; Show or hide by answer; File uploads; Your branding
Website embed | Put a form on your site in minutes. | Copy and paste; Thank-you page; Starts a workflow; Spam protection
E-signatures | Collect signatures on any device. | Several signers; Signing certificate; Reminders; Stored on the file
Agreement templates | Keep one approved version for the whole team. | Auto-filled details; Version history; By state; Your attorney’s wording
Online notarization | Planned through a partner, for documents that need it. | Video session; ID check; Finished copy saved; Started from the client file`),
  area('brand', 'White label', '/features/white-label/', 'portals', 'Your name on everything a client sees.', `
Your logo and colors | Set them once and they apply everywhere. | Portals; Emails; Forms; Documents
Your web address | Clients sign in at your domain. | Portal; Partner portal; Forms; Secure connection
Branded emails | Messages that look like they came from you. | Templates; Your sender name; Signatures; Preview first
Branded documents | Letters, reports and agreements that match. | Letterhead; Footer details; By location; Saved as PDF`),
  area('team', 'Team and security', '/features/security/', 'team', 'The right access for each person, on the record.', `
Roles and permissions | Decide who can see, change and export. | Ready-made roles; Your own roles; By document type; By location
Outside contractors | Give limited access without sharing a login. | Assigned clients only; End date; No exports; Activity recorded
Two-step sign-in | A password alone is not enough. | Required by role; Authenticator app; Device list; Sign out remotely
Audit history | See who looked at what, and when. | Views and edits; Approvals; Exports; Search by client
Locations and departments | Run several offices from one account. | Separate queues; Local managers; Shared standards; Combined reporting
Your data | Take it with you whenever you need to. | Full export; Retention rules; Backups; Deletion on request`),
];
export const highlightCount = areas.reduce((n, a) => n + a.items.length, 0);
/** Areas shown on a given page, matched by link. White label and team pages share related areas. */
export const areaFor = (href: string) => areas.find((a) => a.href === href) ?? (href === '/features/team-management/' ? areas.find((a) => a.id === 'team') : undefined);
