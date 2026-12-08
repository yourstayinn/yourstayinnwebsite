// Generates public/admin/config.yml (the Decap CMS editor layout) and checks that every
// piece of copy in src/content/pages and src/content/shared has a labelled field.
//   npm run cms:config   writes the file
//   npm run cms:check    fails if the committed file is stale or a field is missing
import { readFile, writeFile } from 'node:fs/promises';
import { stringify } from 'yaml';
import { str, txt, section, fixedList, cardList, openList, one, many, titleText, LINK_HINT, seo } from './fields.mjs';

const root = new URL('../../', import.meta.url);
const configPath = new URL('public/admin/config.yml', root);

const proof = (count) =>
  cardList('proofPoints', 'Tick list under the buttons', one(str('point', 'Point')), `Short points shown with a tick. There are ${count}.`);
const steps = (hint) => cardList('steps', 'Steps (numbered automatically)', titleText('Step heading', 'Step text'), hint);
const faqList = openList(
  'questions',
  'Questions and answers',
  many([str('question', 'Question'), txt('answer', 'Answer')], '{{fields.question}}'),
  'These questions also appear on the Services page, in this order. The full FAQ page is edited under "FAQs".',
  'question',
);
const options = (name, label) => fixedList(name, label, one(str('option', 'Option')), 'The wording people see. The value sent with the form stays the same, so you can only reword these, not add or remove them.');

const page = (name, label, file, preview_path, fields, description) => ({ name, label, file, preview_path, ...(description ? { description } : {}), fields });

const pages = [
  page('home', 'Home', 'src/content/pages/home.json', '', [
    section('hero', '1. Top of page', [
      str('heading', 'Main heading'),
      txt('lede', 'Intro paragraph'),
      str('primaryButton', 'Orange button', 'Scrolls to the postcode box.'),
      str('secondaryButton', 'Outline button', 'Scrolls to "How it works".'),
      proof(4),
      str('guestLineText', 'Guest line text', 'The sentence before the "Book Your Stay" link.'),
      str('guestLineLink', 'Guest line link', 'Links to /stay/.'),
      str('imageAlt', 'Photo description (for screen readers)'),
    ]),
    section('whySwitch', '2. Why landlords are switching', [
      str('heading', 'Heading'),
      openList('paragraphs', 'Paragraphs', one(txt('paragraph', 'Paragraph')), undefined, 'paragraph'),
    ]),
    section('comparison', '3. Long let or short let comparison', [
      str('heading', 'Heading'),
      txt('lede', 'Intro paragraph'),
      str('traditionalLabel', 'Label above the left column'),
      str('managedLabel', 'Label above the right column'),
      cardList('rows', 'Comparison rows', many([str('label', 'Row heading'), txt('traditional', 'Traditional buy-to-let'), txt('managed', 'Managed by YourStayInn')], '{{fields.label}}')),
      txt('footnote', 'Small print under the comparison'),
      str('button', 'Button', 'Scrolls to the postcode box.'),
    ]),
    section('included', "4. What's included", [str('heading', 'Heading'), txt('lede', 'Intro paragraph'), cardList('cards', 'Cards', titleText('Card heading', 'Card text'))]),
    section('howItWorks', '5. How it works', [
      str('heading', 'Heading'),
      steps('These steps also appear on the Services page, in the same order, and on /how-it-works/. The number of steps is fixed so the layout keeps its shape.'),
      str('button', 'Button', 'Scrolls to the postcode box on Home and on Services. The wording is shared.'),
    ]),
    section('faqs', '6. Questions landlords ask', [
      str('heading', 'Heading'),
      faqList,
      str('allFaqsButton', 'Button', 'Links to /faqs/. The same button appears on the Services page.'),
    ], 'This block also appears on the Services page, with the same questions, answers, order and button.'),
    seo('the homepage'),
  ], 'How it works and Questions landlords ask also appear on the Services page. The postcode box at the bottom is shared with Services: edit it under "Shared: header, footer and repeated sections".'),
  page('services', 'Services', 'src/content/pages/services.json', 'services/', [
    section('hero', '1. Top of page', [str('heading', 'Main heading'), txt('lede', 'Intro paragraph'), str('button', 'Orange button', 'Scrolls to the postcode box.'), proof(4), str('imageAlt', 'Photo description (for screen readers)')]),
    section('directBookings', '2. Direct bookings (navy band)', [
      str('tag', 'Small label above the heading'),
      str('heading', 'Heading'),
      txt('lead', 'Large first paragraph'),
      txt('paragraph', 'Second paragraph'),
      str('exampleLabel', 'Example box label'),
      txt('exampleText', 'Example box text'),
      txt('note', 'Small print'),
      str('reasonsHeading', 'Right-hand heading'),
      cardList('reasons', 'Reasons', titleText('Reason heading', 'Reason text')),
    ]),
    section('ourServices', '3. Our services', [str('heading', 'Heading'), txt('lede', 'Intro paragraph'), cardList('cards', 'Service cards', titleText('Card heading', 'Card text'))]),
    section('whatWeHandle', '4. What we handle for you', [str('heading', 'Heading'), txt('lede', 'Intro paragraph'), cardList('cards', 'Cards', titleText('Card heading', 'Card text'))]),
    seo('/services/'),
  ], 'How it works and Questions landlords ask are the same as the homepage. Edit them on Home, sections 5 and 6, so the two pages stay identical. The postcode box at the bottom is shared with Home: edit it under "Shared: header, footer and repeated sections".'),
  page('stay', 'Book Your Stay', 'src/content/pages/stay.json', 'stay/', [
    section('hero', '1. Top of page', [str('heading', 'Main heading'), txt('lede', 'Intro paragraph'), txt('audience', 'Second paragraph'), str('button', 'Orange button', 'Scrolls to the enquiry form.'), proof(4), str('imageAlt', 'Photo description (for screen readers)')]),
    section('whatWeArrange', '2. What we can arrange', [
      str('heading', 'Heading'),
      txt('lede', 'Intro paragraph'),
      fixedList('cards', 'Stay type cards', many([str('title', 'Card heading'), txt('text', 'Card text'), str('example', 'Example line'), str('imageAlt', 'Photo description (for screen readers)')], '{{fields.title}}'), 'Edit the wording only. Each card keeps its photo and the booking type it selects in the form.'),
      str('cardButton', 'Button on each card', 'Scrolls to the form and selects that booking type.'),
    ]),
    section('network', '3. Our property network (navy band)', [
      str('tag', 'Small label above the heading'),
      str('heading', 'Heading'),
      txt('lead', 'Large first paragraph'),
      txt('paragraph', 'Second paragraph'),
      txt('note', 'Small print'),
      str('button', 'Button', 'Scrolls to the enquiry form.'),
      cardList('points', 'Right-hand points', titleText('Point heading', 'Point text')),
    ]),
    section('howItWorks', '4. How it works', [str('heading', 'Heading'), steps(), str('button', 'Button', 'Scrolls to the enquiry form.')]),
    section('reviews', '5. Guest reviews', [str('heading', 'Heading', 'The reviews themselves are under "Shared: header, footer and repeated sections" → Guest reviews.')]),
    section('enquiry', '6. Booking enquiry form', [
      str('heading', 'Heading'),
      txt('lede', 'Intro paragraph'),
      section('form', 'Form wording', [
        str('aboutYouHeading', 'First group heading'),
        str('nameLabel', 'Name label'),
        str('emailLabel', 'Email label'),
        str('phoneLabel', 'Phone label'),
        str('companyLabel', 'Company label'),
        str('onBehalfLabel', '"On behalf of someone else" tick box'),
        str('theStayHeading', 'Second group heading'),
        str('locationLabel', 'Location label'),
        str('locationPlaceholder', 'Location hint text (inside the box)'),
        str('guestsLabel', 'Number of guests label'),
        str('checkinLabel', 'Check-in label'),
        str('checkoutLabel', 'Check-out label'),
        str('flexibleLabel', '"Flexible dates" tick box'),
        str('flexibleDetailsLabel', 'Flexible dates details label'),
        str('flexibleDetailsPlaceholder', 'Flexible dates hint text'),
        str('bookingTypeLabel', 'Booking type label'),
        str('chooseOne', 'Drop-down prompt'),
        options('bookingTypeOptions', 'Booking type choices'),
        str('budgetLabel', 'Budget label'),
        str('budgetPlaceholder', 'Budget hint text'),
        str('requirementsLabel', 'Requirements label'),
        str('requirementsPlaceholder', 'Requirements hint text'),
        txt('privacyNote', 'Privacy note under the form', LINK_HINT + ' It goes to the privacy policy.'),
        str('submitButton', 'Send button'),
      ], 'Labels and wording only. Field names, the form name and where submissions go are fixed.'),
    ]),
    seo('/stay/'),
  ]),
  page('about', 'About', 'src/content/pages/about.json', 'about/', [
    section('hero', '1. Top of page', [str('heading', 'Main heading'), txt('lede', 'Intro paragraph'), str('imageAlt', 'Photo description (for screen readers)')]),
    section('whyWeLoveIt', '2. Why we love what we do', [str('heading', 'Heading'), txt('lede', 'Intro paragraph'), cardList('cards', 'Cards', titleText('Card heading', 'Card text')), txt('closing', 'Closing paragraph')]),
    section('twoSides', '3. How the two sides work together (navy band)', [
      str('heading', 'Heading'),
      txt('intro', 'Intro line'),
      str('landlordTag', 'Left panel label'),
      str('landlordHeading', 'Left panel heading'),
      txt('landlordText', 'Left panel text'),
      str('bookerTag', 'Right panel label'),
      str('bookerHeading', 'Right panel heading'),
      txt('bookerText', 'Right panel text'),
      txt('statement', 'Statement under the panels'),
      str('servicesButton', 'Orange button', 'Links to /services/.'),
      str('stayButton', 'Outline button', 'Links to /stay/.'),
    ]),
    section('vision', '4. Our vision', [str('heading', 'Heading'), txt('lede', 'Intro paragraph'), cardList('cards', 'Cards', titleText('Card heading', 'Card text'))]),
    section('reviews', '5. Guest reviews', [
      str('heading', 'Heading'),
      str('order', 'Which reviews, in what order', 'Numbers from the shared Guest reviews list, separated by commas, for example "1, 3, 2". Leave empty to show them all in list order.'),
    ]),
    section('help', '6. How can we help?', [
      str('heading', 'Heading'),
      str('landlordHeading', 'Left card heading'),
      txt('landlordText', 'Left card text'),
      str('landlordButton', 'Left card button', 'Links to /services/.'),
      str('landlordLink', 'Left card text link', 'Links to the landlord enquiry form on /contact/.'),
      str('guestHeading', 'Right card heading'),
      txt('guestText', 'Right card text'),
      str('guestButton', 'Right card button', 'Links to the booking form on /stay/.'),
    ], 'This section also appears at the bottom of the Guides page, with the same wording, buttons and links.'),
    seo('/about/'),
  ]),
  page('contact', 'Contact', 'src/content/pages/contact.json', 'contact/', [
    section('hero', '1. Top of page', [str('heading', 'Main heading'), txt('lede', 'Intro line')]),
    section('details', '2. Get in touch', [
      str('heading', 'Heading'),
      str('phoneLabel', 'Phone label', 'The number itself is in Site settings.'),
      str('emailLabel', 'Email label', 'The address itself is in Site settings.'),
      str('forecastLine', 'Forecast line', LINK_HINT + ' It goes to /free-revenue-forecast/.'),
      str('stayLine', 'Accommodation line', LINK_HINT + ' It goes to the booking form on /stay/.'),
    ]),
    section('enquiry', '3. Landlord enquiry form', [
      str('heading', 'Heading'),
      section('form', 'Form wording', [
        str('nameLabel', 'Name label'),
        str('emailLabel', 'Email label'),
        str('phoneLabel', 'Phone label'),
        str('reasonLabel', 'Reason label'),
        str('chooseOne', 'Drop-down prompt'),
        options('reasonOptions', 'Reason choices'),
        str('messageLabel', 'Message label'),
        txt('consent', 'Consent tick box', LINK_HINT + ' It goes to the privacy policy.'),
        str('submitButton', 'Send button'),
      ], 'Labels and wording only. Field names, the form name and where submissions go are fixed.'),
    ]),
    seo('/contact/'),
  ]),
  page('forecast', 'Free revenue forecast', 'src/content/pages/forecast.json', 'free-revenue-forecast/', [
    section('hero', '1. Top of page', [str('heading', 'Main heading'), txt('lede', 'Intro line')]),
    section('howItWorks', '2. How the forecast works (left column)', [str('heading', 'Heading'), cardList('points', 'Points', titleText('Point heading', 'Point text'))]),
    section('form', '3. Forecast form (right column)', [
      txt('intro', 'Line above the form', 'Replaced by "Step 1 of 4" once the page has loaded.'),
      str('chooseOne', 'Drop-down prompt'),
      str('continueButton', 'Continue button'),
      str('backButton', 'Back button'),
      section('step1', 'Step 1: the property', [
        str('heading', 'Step heading'),
        str('postcodeLabel', 'Postcode label'),
        str('propertyTypeLabel', 'Property type label'),
        options('propertyTypeOptions', 'Property type choices'),
        str('bedroomsLabel', 'Bedrooms label'),
        str('bathroomsLabel', 'Bathrooms label'),
        str('furnishedLabel', 'Furnished label'),
        options('furnishedOptions', 'Furnished choices'),
      ]),
      section('step2', 'Step 2: where things stand', [str('heading', 'Step heading'), str('situationLabel', 'Question'), options('situationOptions', 'Choices')]),
      section('step3', 'Step 3: practical details', [
        str('heading', 'Step heading'),
        str('timelineLabel', 'Start date label'),
        options('timelineOptions', 'Start date choices'),
        str('parkingLabel', 'Parking label'),
        options('parkingOptions', 'Parking choices'),
        str('outdoorLabel', 'Outdoor space label'),
        options('outdoorOptions', 'Outdoor space choices'),
        str('photoLinkLabel', 'Photo link label'),
        str('notesLabel', 'Notes label'),
      ]),
      section('step4', 'Step 4: how we reach you', [
        str('heading', 'Step heading'),
        str('nameLabel', 'Name label'),
        str('emailLabel', 'Email label'),
        str('phoneLabel', 'Phone label'),
        str('contactMethodLabel', 'Preferred contact label'),
        options('contactMethodOptions', 'Preferred contact choices'),
        txt('consent', 'Consent tick box', LINK_HINT + ' It goes to the privacy policy.'),
        str('submitButton', 'Send button'),
      ]),
    ], 'Labels and wording only. Field names, the form name, the bedroom and bathroom numbers and where submissions go are fixed.'),
    seo('/free-revenue-forecast/'),
  ]),
  page('faqs', 'FAQs page', 'src/content/pages/faqs.json', 'faqs/', [
    section('hero', '1. Top of page', [str('heading', 'Main heading'), txt('lede', 'Intro line')]),
    str('questionsCountLabel', '2. Word after the question count', 'As in "6 questions" on the two buttons at the top.'),
    section('owners', '3. Property owners group', [str('heading', 'Heading'), txt('text', 'Intro line'), str('link', 'Link under the questions', 'Links to /services/.')], 'The questions themselves are under "FAQs".'),
    section('guests', '4. Guests group', [str('heading', 'Heading'), txt('text', 'Intro line'), str('link', 'Link under the questions', 'Links to the booking form on /stay/.')], 'The questions themselves are under "FAQs".'),
    seo('/faqs/'),
  ], 'The questions and answers are edited under "FAQs". The band at the bottom is shared: see "Shared: header, footer and repeated sections".'),
  page('guides', 'Guides page', 'src/content/pages/guides.json', 'guides/', [
    section('hero', '1. Top of page', [str('heading', 'Main heading'), txt('lede', 'Intro line')]),
    str('guidesCountLabel', '2. Word after the guide count', 'As in "8 guides" on the buttons at the top.'),
    str('comingSoonLabel', '3. Button text when a group is empty'),
    section('categoryLabels', '4. Category labels on guide cards', [str('fees', 'Fees'), str('rules', 'Rules'), str('setup', 'Setup'), str('income', 'Income')]),
    section('owners', '5. Property owners group', [str('heading', 'Heading'), txt('text', 'Intro line'), str('empty', 'Text when there are no guides')]),
    section('guests', '6. Guests group', [str('heading', 'Heading'), txt('text', 'Intro line'), str('empty', 'Text when there are no articles'), str('emptyFollowUp', 'Follow-up sentence', LINK_HINT + ' It goes to the booking form on /stay/.')]),
    seo('/guides/'),
  ], 'Each guide is edited under "Guides". The "How can we help?" section at the bottom is edited on the About page, section 6, so the two pages stay identical.'),
  page('thankYou', 'Thank-you pages (after a form is sent)', 'src/content/pages/thank-you.json', 'thank-you/enquiry/', [
    ...[
      ['enquiry', '1. After the landlord enquiry form (/thank-you/enquiry/)'],
      ['forecast', '2. After the forecast form (/thank-you/forecast/)'],
      ['stay', '3. After the booking enquiry form (/thank-you/stay/)'],
    ].map(([name, label]) =>
      section(name, label, [str('heading', 'Heading'), txt('text', 'Text'), str('button', 'Button'), str('seoTitle', 'Browser tab title'), str('seoDescription', 'Description (not shown on the page)')]),
    ),
  ]),
  page('notFound', 'Page not found (404)', 'src/content/pages/not-found.json', '404.html', [
    str('heading', '1. Heading'),
    str('lede', '2. Intro line'),
    fixedList('links', '3. Links', one(str('link', 'Link text'))),
    seo('the 404 page'),
  ]),
];

const shared = [
  {
    name: 'header',
    label: 'Header and menu (every page)',
    file: 'src/content/shared/header.json',
    preview_path: '',
    fields: [
      str('skipLink', 'Skip link (keyboard users)'),
      fixedList('navigation', 'Top menu (desktop)', one(str('label', 'Menu item')), 'Services, Guides, About, Book Your Stay. Wording only: the pages they open are fixed.'),
      str('forecastButtonShort', 'Forecast button, short (smaller screens)'),
      str('forecastButtonFull', 'Forecast button, full (wide screens)'),
      str('menuButton', 'Menu button (phones)'),
      fixedList('mobileMenu', 'Phone menu items', one(str('label', 'Menu item')), 'Services, Guides, About, Book Your Stay, FAQs, Contact. Wording only.'),
      str('mobileMenuCallPrefix', 'Word before the phone number in the phone menu'),
      str('mobileBarCall', 'Phone bottom bar: call button'),
      str('mobileBarForecast', 'Phone bottom bar: forecast button'),
    ],
  },
  {
    name: 'footer',
    label: 'Footer (every page)',
    file: 'src/content/shared/footer.json',
    preview_path: '',
    fields: [
      txt('tagline', 'Line under the logo', 'The email address and phone number come from Site settings.'),
      { ...fixedList('columns', 'Link columns', many([str('heading', 'Column heading'), fixedList('links', 'Links', one(str('label', 'Link text')))], '{{fields.heading}}'), 'Wording only. Each link keeps its destination.'), collapsed: false },
      str('companyNumberLabel', 'Text before the company number', 'The number and address themselves are in Site settings.'),
      str('registeredOfficeLabel', 'Text before the registered office'),
      str('rightsReserved', 'Text after the copyright line'),
      fixedList('legalLinks', 'Policy links', one(str('label', 'Link text')), 'Privacy Policy, Terms of Service, Cookie Policy. Wording only.'),
    ],
  },
  {
    name: 'forecastBox',
    label: 'Postcode box (bottom of Home and Services)',
    file: 'src/content/shared/forecast-box.json',
    preview_path: '',
    fields: [
      str('heading', 'Heading'),
      txt('text', 'Text'),
      str('callPrefix', 'Words before the phone number'),
      str('fieldLabel', 'Field label (screen readers)'),
      str('fieldPlaceholder', 'Hint text inside the box'),
      str('button', 'Button', 'Opens the forecast form with the postcode filled in.'),
    ],
  },
  {
    name: 'ctaBand',
    label: 'Forecast band (bottom of the FAQs page and the area and service pages)',
    file: 'src/content/shared/cta-band.json',
    preview_path: 'faqs/',
    fields: [str('heading', 'Heading'), txt('text', 'Text'), str('primaryButton', 'Orange button', 'Links to /free-revenue-forecast/.'), str('secondaryButton', 'Outline button', 'Links to /contact/.')],
  },
  {
    name: 'guestReviews',
    label: 'Guest reviews (Book Your Stay and About)',
    file: 'src/content/shared/guest-reviews.json',
    preview_path: 'stay/#reviews',
    fields: [
      str('carouselLabel', 'Carousel name (screen readers)'),
      openList('reviews', 'Reviews', many([txt('quote', 'Review text'), str('name', 'Name line'), str('credit', 'Credit line')], '{{fields.name}}'), 'Only add reviews that are real and that you have permission to use. Reviews are numbered from 1 in this order (used by the About page).', 'review'),
    ],
  },
];

const noPreviewPane = { editor: { preview: false } };
const collections = [
  {
    name: 'pages',
    label: 'Pages',
    description: 'Choose a page. Its sections are listed in the same order as on the website.',
    ...noPreviewPane,
    files: pages,
  },
  {
    name: 'shared',
    label: 'Shared: header, footer and repeated sections',
    description: 'Text that appears on more than one page. A change here updates every page that shows it.',
    ...noPreviewPane,
    files: shared,
  },
  {
    name: 'morePages',
    label: 'Other pages (Airbnb management, Areas and similar)',
    description: 'Landing pages kept mainly for search: /airbnb-management/, /direct-bookings/, /how-it-works/, /management-fees/, /serviced-accommodation-management/ and /locations/.',
    folder: 'src/content/more-pages',
    create: false,
    delete: false,
    extension: 'md',
    format: 'frontmatter',
    identifier_field: 'title',
    preview_path: '{{slug}}/',
    ...noPreviewPane,
    fields: [
      str('title', 'Main heading'),
      txt('lede', 'Intro line'),
      { label: 'Page text', name: 'body', widget: 'markdown', buttons: ['bold', 'italic', 'link', 'heading-two', 'bulleted-list', 'numbered-list'], editor_components: [], hint: 'Use "Heading 2" for section headings. The numbered steps on /how-it-works/ come from the homepage "How it works" section, and the town cards on /locations/ come from "Areas".' },
      { ...str('cardLinkPrefix', 'Areas page only: words before the town name on each card'), required: false },
      { ...str('otherTownsHeading', 'Areas page only: "Other towns" heading on each town page'), required: false },
      str('seoTitle', 'Browser tab and Google title'),
      txt('description', 'Google description'),
    ],
  },
];

async function existingTail() {
  // Site settings, guides, areas, FAQs and legal pages keep their hand-written definitions,
  // stored in scripts/cms/collections-extra.yml.
  return readFile(new URL('scripts/cms/collections-extra.yml', root), 'utf8');
}

const header = `# Generated by scripts/cms/build-config.mjs. Edit that script, then run: npm run cms:config
# The build fills in backend.branch, site_domain and site_url for the site being built
# (scripts/inject-cms-config.mjs).

local_backend: true
publish_mode: editorial_workflow
show_preview_links: true

backend:
  name: github
  repo: yourstayinn/yourstayinnwebsite
  branch: main
  site_domain: yourstayinn.com
  commit_messages:
    create: 'Content: create {{collection}} "{{slug}}"'
    update: 'Content: update {{collection}} "{{slug}}"'
    delete: 'Content: delete {{collection}} "{{slug}}"'
    uploadMedia: 'Content: upload "{{path}}"'
    deleteMedia: 'Content: delete "{{path}}"'

site_url: https://yourstayinn.com
display_url: https://yourstayinn.com
media_folder: src/assets/uploads
public_folder: /src/assets/uploads

`;

const generated = header + stringify({ collections }, { lineWidth: 0, aliasDuplicateObjects: false }) + (await existingTail());

// ---- coverage check: every value in each JSON file has a field, and every field has a value.
function check(fields, data, where, problems) {
  const names = new Set(fields.map((field) => field.name));
  for (const key of Object.keys(data)) if (!names.has(key)) problems.push(`${where}.${key} has no editor field`);
  for (const field of fields) {
    const value = data[field.name];
    if (value === undefined) {
      if (field.required !== false) problems.push(`${where}.${field.name} is in the editor but not in the file`);
      continue;
    }
    if (field.widget === 'object') check(field.fields, value, `${where}.${field.name}`, problems);
    if (field.widget === 'list') {
      if (!Array.isArray(value)) problems.push(`${where}.${field.name} should be a list`);
      else if (field.fields) value.forEach((item, index) => check(field.fields, item, `${where}.${field.name}[${index}]`, problems));
      else if (field.field && value.some((item) => typeof item !== 'string')) problems.push(`${where}.${field.name} should hold text items`);
    }
    if ((field.widget === 'string' || field.widget === 'text') && typeof value !== 'string') problems.push(`${where}.${field.name} should be text`);
  }
}
const problems = [];
for (const entry of [...pages, ...shared]) {
  const data = JSON.parse(await readFile(new URL(entry.file, root), 'utf8'));
  check(entry.fields, data, entry.file, problems);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

if (process.argv.includes('--check')) {
  const current = await readFile(configPath, 'utf8');
  if (current !== generated) {
    console.error('public/admin/config.yml is out of date. Run: npm run cms:config');
    process.exit(1);
  }
  console.log('CMS config is current and covers every content field.');
} else {
  await writeFile(configPath, generated);
  console.log('Wrote public/admin/config.yml');
}
