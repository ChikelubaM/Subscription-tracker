export const generateEmailTemplate = ({
    userName,
    subscriptionName,
    renewalDate,
    planName,
    price,
    paymentMethod,
    accountSettingsLink,
    supportLink,
    daysLeft,
}) => `
<div style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; background-color: #f9fafb; padding: 20px;">
    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e5e7eb;">
        <tr>
            <td style="background-color: #0f172a; padding: 40px 20px; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: -0.025em; font-weight: 700;">Subscription <span style="color: #38bdf8;">Tracker</span></h1>
                <p style="color: #94a3b8; margin-top: 8px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 500;">Powered by TcmLogic</p>
            </td>
        </tr>
        
        <tr>
            <td style="padding: 40px 30px;">
                <h2 style="font-size: 18px; font-weight: 600; margin-top: 0; color: #0f172a;">Renewal Reminder</h2>
                <p style="font-size: 15px; color: #4b5563;">Hello <strong>${userName}</strong>,</p>
                <p style="font-size: 15px; color: #4b5563; margin-bottom: 30px;">
                    This is a friendly notice that your <strong>${subscriptionName}</strong> subscription is scheduled to renew on 
                    <span style="color: #0f172a; font-weight: 600;">${renewalDate}</span>. 
                    You have <span style="background-color: #fef9c3; color: #854d0e; padding: 2px 6px; border-radius: 4px; font-weight: 600;">${daysLeft} days remaining</span>.
                </p>
                
                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="border: 1px solid #f3f4f6; border-radius: 8px; margin-bottom: 30px;">
                    <tr style="background-color: #f8fafc;">
                        <td style="padding: 15px; border-bottom: 1px solid #f3f4f6; font-size: 14px; color: #64748b;">Subscription</td>
                        <td style="padding: 15px; border-bottom: 1px solid #f3f4f6; font-size: 14px; text-align: right; font-weight: 500; color: #0f172a;">${planName}</td>
                    </tr>
                    <tr>
                        <td style="padding: 15px; border-bottom: 1px solid #f3f4f6; font-size: 14px; color: #64748b;">Renewal Amount</td>
                        <td style="padding: 15px; border-bottom: 1px solid #f3f4f6; font-size: 14px; text-align: right; font-weight: 700; color: #0f172a;">${price}</td>
                    </tr>
                    <tr style="background-color: #f8fafc;">
                        <td style="padding: 15px; font-size: 14px; color: #64748b;">Payment Method</td>
                        <td style="padding: 15px; font-size: 14px; text-align: right; font-weight: 500; color: #0f172a;">${paymentMethod}</td>
                    </tr>
                </table>

                <div style="text-align: center; margin-bottom: 30px;">
                    <a href="${accountSettingsLink}" style="background-color: #0f172a; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 14px; display: inline-block;">View Subscription Details</a>
                </div>
                
                <p style="font-size: 13px; color: #94a3b8; text-align: center;">
                    Want to make changes? Update your preferences in your <a href="${accountSettingsLink}" style="color: #38bdf8; text-decoration: none;">account dashboard</a>.
                    <br />
                    Questions? <a href="${supportLink}" style="color: #38bdf8; text-decoration: none;">Contact Support</a>.
                </p>
            </td>
        </tr>
        
        <tr>
            <td style="background-color: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
                <p style="margin: 0; font-size: 11px; color: #94a3b8; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">TcmLogic Systems</p>
                <p style="margin: 8px 0 0; font-size: 11px; color: #cbd5e1;">
                    Automated Subscription Management & Logic.
                </p>
            </td>
        </tr>
    </table>
</div>
`;


export const emailTemplates = [
    {
        label: "7 days before reminder",
        generateSubject: (data) => `Renewal Notice: Your ${data.subscriptionName} subscription renews in 7 days`,
        generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 7 }),
    },
    {
        label: "5 days before reminder",
        generateSubject: (data) => `Upcoming: ${data.subscriptionName} renewal in 5 days`,
        generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 5 }),
    },
    {
        label: "2 days before reminder",
        generateSubject: (data) => `Final Reminder: ${data.subscriptionName} renews in 48 hours`,
        generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 2 }),
    },
    {
        label: "1 days before reminder",
        generateSubject: (data) => `URGENT: Your ${data.subscriptionName} subscription renews tomorrow`,
        generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 1 }),
    },
];