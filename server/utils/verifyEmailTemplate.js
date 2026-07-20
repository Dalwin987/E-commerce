export const verifyEmailTemplate = ({ name, url }) => `
  <div style="font-family: Arial, sans-serif; line-height: 1.5;">
    <h2>Hello ${name},</h2>
    <p>Thank you for registering. Please verify your email by clicking below:</p>
    <a href="${url}" 
       style="display:inline-block; padding:10px 20px; margin-top:10px; 
              background-color:#4CAF50; color:white; text-decoration:none; border-radius:5px;">
      Verify Email
    </a>
    <p>If you did not register, ignore this email.</p>
  </div>
`;