# Call Back Form Template

A professional, mobile-responsive call-back request form similar to Jotform's template, built with modern web technologies and comprehensive configuration options.

## ✨ Features

- **Clean, Modern Design** - Professional appearance with smooth animations
- **Mobile-Responsive** - Optimized for all device sizes
- **Conditional Logic** - Dynamic field visibility based on user selections
- **Real-time Validation** - Client-side validation with helpful error messages
- **Branding Customization** - Easy color and logo customization
- **Accessibility** - WCAG compliant with keyboard navigation support
- **Form Engine Ready** - JSON configuration for easy import

## 🚀 Quick Start

1. **Clone or download** the project files
2. **Open `index.html`** in your web browser
3. **Customize branding** by editing the CSS variables in `styles.css`
4. **Deploy** to your web server

## 📁 File Structure

```
Call Back Form/
├── index.html          # Main HTML structure
├── styles.css          # Styling and branding
├── script.js           # Form logic and validation
├── form-config.json    # Form configuration (for form engines)
├── README.md           # This documentation
└── placeholder-logo.png # Replace with your logo
```

## 🎨 Branding Customization

### Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2563eb;      /* Your brand color */
    --primary-hover: #1d4ed8;      /* Hover state */
    --secondary-color: #64748b;    /* Secondary text */
    --accent-color: #f59e0b;       /* Accent highlights */
    --success-color: #10b981;      /* Success messages */
    --error-color: #ef4444;        /* Error messages */
}
```

### Logo and Text
Replace the placeholder content in `index.html`:

```html
<!-- Replace with your company logo -->
<img src="your-logo.png" alt="Your Company Logo" id="company-logo">

<!-- Customize title and subtitle -->
<h1 class="form-title" id="form-title">Your Custom Title</h1>
<p class="form-subtitle" id="form-subtitle">Your custom subtitle</p>
```

## 🔧 Form Configuration

The `form-config.json` file contains the complete form structure and can be imported into form engines like:

- **Formspree**
- **Netlify Forms**
- **Webflow Forms**
- **Custom form builders**

### Key Configuration Sections

#### Fields
Each field includes:
- Input type and validation rules
- Styling and layout options
- Conditional logic triggers

#### Conditional Logic
```json
{
  "conditionalLogic": [
    {
      "trigger": {
        "field": "reason",
        "operator": "equals",
        "value": "other"
      },
      "actions": [
        {
          "type": "show",
          "target": "otherReason"
        }
      ]
    }
  ]
}
```

#### Integrations
Pre-configured for:
- CRM systems (HubSpot, Salesforce, Pipedrive)
- Spreadsheet services (Google Sheets, Excel Online)
- Email services (SendGrid, Mailgun, EmailJS)

## 📧 Email Integration

### Acknowledgment Emails
Automatically send confirmation emails to leads using:

#### EmailJS (Client-side)
```javascript
// In script.js - sendAcknowledgmentEmail method
EmailJS.send('service_id', 'template_id', {
    to_email: data.email,
    to_name: data.fullName,
    callback_date: data.callbackDate,
    callback_time: data.callbackTime,
    reason: data.reason
});
```

#### SendGrid (Server-side)
```javascript
// Backend implementation
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
    to: data.email,
    from: 'noreply@yourcompany.com',
    subject: 'Thank you for your call back request',
    templateId: 'your-template-id',
    dynamicTemplateData: {
        name: data.fullName,
        callbackDate: data.callbackDate,
        callbackTime: data.callbackTime
    }
};
```

## 🔗 CRM Integration

### HubSpot Example
```javascript
// Backend implementation
const hubspot = require('@hubspot/api-client');
const hubspotClient = new hubspot.Client({ accessToken: process.env.HUBSPOT_ACCESS_TOKEN });

// Create contact
const contactProperties = {
    firstname: data.fullName.split(' ')[0],
    lastname: data.fullName.split(' ').slice(1).join(' '),
    email: data.email,
    phone: data.phone
};

const contact = await hubspotClient.crm.contacts.basicApi.create({ properties: contactProperties });

// Create deal
const dealProperties = {
    dealname: `Call Back Request - ${data.reason}`,
    dealstage: 'New Lead',
    amount: '0',
    closedate: data.callbackDate
};

const deal = await hubspotClient.crm.deals.basicApi.create({ properties: dealProperties });
```

### Salesforce Example
```javascript
// Using JSforce library
const jsforce = require('jsforce');

const conn = new jsforce.Connection({
    loginUrl: process.env.SF_LOGIN_URL
});

await conn.login(process.env.SF_USERNAME, process.env.SF_PASSWORD + process.env.SF_SECURITY_TOKEN);

// Create lead
const lead = await conn.sobject('Lead').create({
    FirstName: data.fullName.split(' ')[0],
    LastName: data.fullName.split(' ').slice(1).join(' '),
    Email: data.email,
    Phone: data.phone,
    Company: 'Unknown',
    Description: `Call back requested for ${data.callbackDate} at ${data.callbackTime}. Reason: ${data.reason}`
});
```

## 📊 Spreadsheet Integration

### Google Sheets
```javascript
// Using Google Sheets API
const { google } = require('googleapis');

const auth = new google.auth.GoogleAuth({
    keyFile: 'path/to/service-account-key.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
});

const sheets = google.sheets({ version: 'v4', auth });

const values = [
    [
        new Date().toISOString(),
        data.fullName,
        data.email,
        data.phone,
        data.callbackDate,
        data.callbackTime,
        data.reason,
        data.otherReason || '',
        data.description || '',
        data.urgency,
        data.newsletter ? 'Yes' : 'No'
    ]
];

await sheets.spreadsheets.values.append({
    spreadsheetId: 'your-spreadsheet-id',
    range: 'Call Back Requests!A:K',
    valueInputOption: 'RAW',
    insertDataOption: 'INSERT_ROWS',
    resource: { values }
});
```

## 🚀 Deployment

### Static Hosting
Deploy to any static hosting service:

- **Netlify** - Drag and drop the folder
- **Vercel** - Connect your GitHub repository
- **GitHub Pages** - Push to a repository
- **AWS S3** - Upload files to S3 bucket

### Backend Integration
For full functionality, you'll need a backend to handle:

1. **Form submissions** - Process and store data
2. **Email sending** - Acknowledgment and internal notifications
3. **CRM integration** - Create leads and deals
4. **Data validation** - Server-side security checks

## 🔒 Security Considerations

- **CSRF Protection** - Implement CSRF tokens
- **Rate Limiting** - Prevent form spam
- **Input Sanitization** - Clean user inputs
- **HTTPS** - Always use secure connections
- **Data Privacy** - Comply with GDPR/CCPA

## 📱 Mobile Optimization

The form is fully responsive with:
- Touch-friendly input sizes
- Optimized spacing for mobile
- Proper viewport meta tags
- Mobile-first CSS approach

## ♿ Accessibility Features

- **ARIA labels** for screen readers
- **Keyboard navigation** support
- **Focus indicators** for all interactive elements
- **Semantic HTML** structure
- **Color contrast** compliance

## 🧪 Testing

### Browser Compatibility
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Testing Checklist
- [ ] Form validation works correctly
- [ ] Conditional fields appear/disappear
- [ ] Mobile responsiveness
- [ ] Accessibility features
- [ ] Email integration
- [ ] CRM integration (if applicable)

## 🔄 Updates and Maintenance

### Regular Tasks
1. **Update dependencies** - Keep libraries current
2. **Test integrations** - Verify API connections
3. **Monitor submissions** - Check for errors
4. **Update branding** - Refresh logos/colors as needed

### Version Control
Use Git to track changes:
```bash
git init
git add .
git commit -m "Initial call back form implementation"
git remote add origin your-repository-url
git push -u origin main
```

## 📞 Support

For questions or customization help:
1. Check the configuration file for options
2. Review the JavaScript code for logic
3. Test in different browsers and devices
4. Validate HTML and CSS for errors

## 📄 License

This template is provided as-is for educational and commercial use. Customize as needed for your specific requirements.

---

**Built with ❤️ for modern web development**
