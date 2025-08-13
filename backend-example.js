// Backend Example for Call Back Form
// This is a Node.js/Express example for handling form submissions

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const nodemailer = require('nodemailer');
const { google } = require('googleapis');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000', 'https://yourdomain.com']
}));

// Rate limiting to prevent spam
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/callback-requests', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Validation middleware
const validateCallbackRequest = (req, res, next) => {
    const { fullName, email, phone, callbackDate, callbackTime, reason } = req.body;
    
    if (!fullName || !email || !phone || !callbackDate || !callbackTime || !reason) {
        return res.status(400).json({
            error: 'Missing required fields',
            required: ['fullName', 'email', 'phone', 'callbackDate', 'callbackTime', 'reason']
        });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }
    
    // Phone validation
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        return res.status(400).json({ error: 'Invalid phone number' });
    }
    
    // Date validation
    const selectedDate = new Date(callbackDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        return res.status(400).json({ error: 'Callback date must be in the future' });
    }
    
    next();
};

// Email configuration
const createTransporter = () => {
    // For Gmail (you'll need to enable 2FA and generate an app password)
    return nodemailer.createTransporter({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASSWORD
        }
    });
    
    // Alternative: SMTP configuration
    // return nodemailer.createTransporter({
    //     host: process.env.SMTP_HOST,
    //     port: process.env.SMTP_PORT,
    //     secure: true,
    //     auth: {
    //         user: process.env.SMTP_USER,
    //         pass: process.env.SMTP_PASS
    //     }
    // });
};

// Send acknowledgment email to lead
const sendAcknowledgmentEmail = async (data) => {
    try {
        const transporter = createTransporter();
        
        const mailOptions = {
            from: process.env.EMAIL_FROM || 'noreply@yourcompany.com',
            to: data.email,
            subject: 'Thank you for your call back request',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">Thank you for your call back request!</h2>
                    
                    <p>Hi ${data.fullName},</p>
                    
                    <p>We've received your call back request and will contact you at your preferred time.</p>
                    
                    <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="margin-top: 0;">Request Details:</h3>
                        <p><strong>Date:</strong> ${data.callbackDate}</p>
                        <p><strong>Time:</strong> ${data.callbackTime}</p>
                        <p><strong>Reason:</strong> ${data.reason === 'other' ? data.otherReason : data.reason}</p>
                        ${data.description ? `<p><strong>Description:</strong> ${data.description}</p>` : ''}
                    </div>
                    
                    <p>We'll call you at <strong>${data.phone}</strong> on <strong>${data.callbackDate}</strong> at <strong>${data.callbackTime}</strong>.</p>
                    
                    <p>If you need to make any changes to your request, please reply to this email or contact us directly.</p>
                    
                    <p>Best regards,<br>The Team at Your Company</p>
                </div>
            `
        };
        
        await transporter.sendMail(mailOptions);
        console.log('Acknowledgment email sent to:', data.email);
        
    } catch (error) {
        console.error('Error sending acknowledgment email:', error);
        // Don't fail the request if email fails
    }
};

// Send internal notification to team
const sendInternalNotification = async (data) => {
    try {
        const transporter = createTransporter();
        
        const mailOptions = {
            from: process.env.EMAIL_FROM || 'noreply@yourcompany.com',
            to: process.env.TEAM_EMAIL || 'team@yourcompany.com',
            subject: `New Call Back Request - ${data.reason}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">New Call Back Request Received</h2>
                    
                    <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="margin-top: 0;">Lead Information:</h3>
                        <p><strong>Name:</strong> ${data.fullName}</p>
                        <p><strong>Email:</strong> ${data.email}</p>
                        <p><strong>Phone:</strong> ${data.phone}</p>
                        <p><strong>Callback Date:</strong> ${data.callbackDate}</p>
                        <p><strong>Callback Time:</strong> ${data.callbackTime}</p>
                        <p><strong>Reason:</strong> ${data.reason === 'other' ? data.otherReason : data.reason}</p>
                        <p><strong>Urgency:</strong> ${data.urgency || 'Not specified'}</p>
                        ${data.description ? `<p><strong>Description:</strong> ${data.description}</p>` : ''}
                        <p><strong>Newsletter Opt-in:</strong> ${data.newsletter ? 'Yes' : 'No'}</p>
                    </div>
                    
                    <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
                    
                    <p>Please schedule this call back and update the CRM accordingly.</p>
                </div>
            `
        };
        
        await transporter.sendMail(mailOptions);
        console.log('Internal notification sent to team');
        
    } catch (error) {
        console.error('Error sending internal notification:', error);
    }
};

// CRM Integration Examples
const createHubSpotContact = async (data) => {
    try {
        const hubspot = require('@hubspot/api-client');
        const hubspotClient = new hubspot.Client({ 
            accessToken: process.env.HUBSPOT_ACCESS_TOKEN 
        });
        
        // Create contact
        const contactProperties = {
            firstname: data.fullName.split(' ')[0],
            lastname: data.fullName.split(' ').slice(1).join(' ') || 'Unknown',
            email: data.email,
            phone: data.phone
        };
        
        const contact = await hubspotClient.crm.contacts.basicApi.create({ 
            properties: contactProperties 
        });
        
        // Create deal
        const dealProperties = {
            dealname: `Call Back Request - ${data.reason}`,
            dealstage: 'New Lead',
            amount: '0',
            closedate: data.callbackDate,
            pipeline: 'default'
        };
        
        const deal = await hubspotClient.crm.deals.basicApi.create({ 
            properties: dealProperties 
        });
        
        console.log('HubSpot contact and deal created:', { contactId: contact.id, dealId: deal.id });
        return { contactId: contact.id, dealId: deal.id };
        
    } catch (error) {
        console.error('Error creating HubSpot contact:', error);
        return null;
    }
};

const createGoogleSheetRow = async (data) => {
    try {
        const auth = new google.auth.GoogleAuth({
            keyFile: process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH,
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
                data.urgency || 'Not specified',
                data.newsletter ? 'Yes' : 'No'
            ]
        ];
        
        await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.GOOGLE_SHEET_ID,
            range: 'Call Back Requests!A:K',
            valueInputOption: 'RAW',
            insertDataOption: 'INSERT_ROWS',
            resource: { values }
        });
        
        console.log('Google Sheet row added successfully');
        return true;
        
    } catch (error) {
        console.error('Error adding to Google Sheet:', error);
        return false;
    }
};

// Main form submission endpoint
app.post('/api/callback-requests', validateCallbackRequest, async (req, res) => {
    try {
        const formData = req.body;
        
        // Add metadata
        formData.submittedAt = new Date().toISOString();
        formData.ipAddress = req.ip;
        formData.userAgent = req.get('User-Agent');
        
        // Store in database (example with MongoDB)
        // const submission = await CallbackRequest.create(formData);
        
        // Send acknowledgment email to lead
        await sendAcknowledgmentEmail(formData);
        
        // Send internal notification to team
        await sendInternalNotification(formData);
        
        // CRM Integration (if enabled)
        if (process.env.HUBSPOT_ENABLED === 'true') {
            await createHubSpotContact(formData);
        }
        
        // Google Sheets Integration (if enabled)
        if (process.env.GOOGLE_SHEETS_ENABLED === 'true') {
            await createGoogleSheetRow(formData);
        }
        
        // Log submission
        console.log('Call back request submitted:', {
            name: formData.fullName,
            email: formData.email,
            date: formData.callbackDate,
            time: formData.callbackTime,
            reason: formData.reason
        });
        
        res.status(200).json({
            success: true,
            message: 'Call back request submitted successfully',
            id: Date.now(), // In production, use actual database ID
            submittedAt: formData.submittedAt
        });
        
    } catch (error) {
        console.error('Error processing call back request:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Failed to process call back request'
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
    console.log(`Call back form backend running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`Form endpoint: http://localhost:${PORT}/api/callback-requests`);
});

// Error handling
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});

module.exports = app;
