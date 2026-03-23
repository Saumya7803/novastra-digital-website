const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const dataDir = path.join(__dirname, '../data');
const contactsFile = path.join(dataDir, 'contacts.json');
const csvFile = path.join(dataDir, 'contacts.csv');

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(contactsFile)) {
    fs.writeFileSync(contactsFile, JSON.stringify([], null, 2));
}

if (!fs.existsSync(csvFile)) {
    fs.writeFileSync(csvFile, 'ID,Name,Email,Phone,Message,Timestamp\n');
}

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

exports.submitContactForm = async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            });
        }

        const contactData = {
            id: Date.now(),
            name,
            email,
            phone: phone || 'N/A',
            message,
            timestamp: new Date().toISOString()
        };

        let contacts = [];
        try {
            const fileData = fs.readFileSync(contactsFile, 'utf8');
            contacts = JSON.parse(fileData);
        } catch (err) {
            contacts = [];
        }

        contacts.push(contactData);
        fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

        const csvLine = `${contactData.id},"${contactData.name}","${contactData.email}","${contactData.phone}","${contactData.message.replace(/"/g, '""')}","${contactData.timestamp}"\n`;
        fs.appendFileSync(csvFile, csvLine);

        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            try {
                const mailOptions = {
                    from: process.env.EMAIL_FROM || 'noreply@novastra.in',
                    to: process.env.EMAIL_TO || 'info@novastra.in',
                    subject: `New Contact Form Submission from ${name}`,
                    html: `
                        <h2>New Contact Form Submission</h2>
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                        <p><strong>Message:</strong></p>
                        <p>${message}</p>
                        <hr>
                        <p><small>Submitted on: ${new Date(contactData.timestamp).toLocaleString()}</small></p>
                    `
                };

                await transporter.sendMail(mailOptions);
                console.log('Email sent successfully to:', process.env.EMAIL_TO);
            } catch (emailError) {
                console.error('Failed to send email:', emailError.message);
            }
        }

        console.log('Contact form submission saved:', contactData);

        res.status(200).json({
            success: true,
            message: 'Thank you for contacting us! We will get back to you soon.'
        });

    } catch (error) {
        console.error('Error processing contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit form. Please try again later.'
        });
    }
};
