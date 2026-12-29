import type { TileColor, TileName } from '~/components/Tile.astro';
/**
 * Everything on the Integrations page. `direct` is what the CRM connects to by itself today (Settings, Connections, and Agent Connections).
 * `apps` connect through Zapier or Make. Move an app to `direct` only once the CRM really has its own connection.
 * `logo` is a file in public/logos (.svg unless it says otherwise). Without one, the name's first letters show in `color`.
 */
export type App = { name: string; logo?: string; color?: string; mark?: string };
export const direct: (App & { does: string })[] = [
  { name: 'Zapier', logo: 'zapier', does: 'Thousands of apps, one connection' },
  { name: 'Twilio', logo: 'twilio', does: 'Send texts and get replies' },
  { name: 'GoHighLevel', logo: 'gohighlevel.png', does: 'New leads and clients sync over' },
  { name: 'Monday CRM', logo: 'monday', does: 'New leads land on your board' },
  { name: 'Aircall', logo: 'aircall', does: 'Calls logged on every client' },
  { name: 'HubSpot', logo: 'hubspot', does: 'Contacts, notes and deals' },
  { name: 'Slack', logo: 'slack', does: 'Messages to your team’s channel' },
  { name: 'Make', logo: 'make', does: 'Start any scenario you build' },
  { name: 'Tidio', logo: 'tidio.png', does: 'Website chats become leads' },
];
export type Group = { id: string; name: string; icon: TileName; color: TileColor; apps: App[] };
export const groups: Group[] = [
  { id: 'phone', name: 'Calls & Texting', icon: 'chat', color: 'blue', apps: [{ name: 'RingCentral', mark: 'RC', color: '#0a5eb8' }, { name: 'CallRail', mark: 'CR', color: '#0b6fb5' }, { name: 'WhatsApp', logo: 'whatsapp' }, { name: 'Telegram', logo: 'telegram' }, { name: 'Zoom', logo: 'zoom' }, { name: 'Microsoft Teams', logo: 'teams' }, { name: 'Discord', logo: 'discord' }] },
  { id: 'email', name: 'Email & Marketing', icon: 'mail', color: 'pink', apps: [{ name: 'Gmail', logo: 'gmail' }, { name: 'Outlook', logo: 'outlook' }, { name: 'Mailchimp', logo: 'mailchimp' }, { name: 'ActiveCampaign', logo: 'activecampaign' }, { name: 'SendGrid', logo: 'sendgrid' }, { name: 'Brevo', logo: 'brevo' }, { name: 'Klaviyo', mark: 'K', color: '#232426' }, { name: 'Constant Contact', mark: 'CC', color: '#0a4fc0' }] },
  { id: 'leads', name: 'Leads & Social', icon: 'trend', color: 'orange', apps: [{ name: 'Facebook Lead Ads', logo: 'facebook' }, { name: 'Instagram', logo: 'instagram' }, { name: 'LinkedIn', logo: 'linkedin' }, { name: 'TikTok', logo: 'tiktok' }, { name: 'Google Ads', logo: 'google-ads' }, { name: 'Typeform', logo: 'typeform' }, { name: 'Jotform', mark: 'J', color: '#d9480f' }] },
  { id: 'crm', name: 'CRM & Support', icon: 'client', color: 'purple', apps: [{ name: 'Salesforce', logo: 'salesforce' }, { name: 'Pipedrive', logo: 'pipedrive' }, { name: 'Zoho CRM', logo: 'zoho' }, { name: 'Keap', mark: 'K', color: '#1f7a34' }, { name: 'Intercom', logo: 'intercom' }, { name: 'Zendesk', logo: 'zendesk' }] },
  { id: 'files', name: 'Calendar & Files', icon: 'report', color: 'teal', apps: [{ name: 'Google Calendar', logo: 'google-calendar' }, { name: 'Calendly', logo: 'calendly' }, { name: 'Google Drive', logo: 'google-drive' }, { name: 'Google Sheets', logo: 'google-sheets' }, { name: 'Dropbox', logo: 'dropbox' }, { name: 'OneDrive', logo: 'onedrive' }, { name: 'DocuSign', logo: 'docusign' }, { name: 'PandaDoc', mark: 'PD', color: '#248567' }] },
  { id: 'work', name: 'Books & Projects', icon: 'chart', color: 'green', apps: [{ name: 'QuickBooks', logo: 'quickbooks' }, { name: 'Xero', logo: 'xero' }, { name: 'FreshBooks', mark: 'FB', color: '#0668c7' }, { name: 'Airtable', logo: 'airtable' }, { name: 'Notion', logo: 'notion' }, { name: 'Asana', logo: 'asana' }, { name: 'Trello', logo: 'trello' }, { name: 'ClickUp', logo: 'clickup' }] },
  { id: 'web', name: 'Websites', icon: 'portal', color: 'gold', apps: [{ name: 'WordPress', logo: 'wordpress' }, { name: 'Shopify', logo: 'shopify' }, { name: 'Webflow', logo: 'webflow' }, { name: 'Squarespace', logo: 'squarespace' }] },
];
