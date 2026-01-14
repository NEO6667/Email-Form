const express = require("express");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.post("/send", async (req, res) => {
  const { name, email, phone, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "YOUR_EMAIL@gmail.com",
      pass: "YOUR_APP_PASSWORD"
    }
  });

  const mailOptions = {
    from: "YOUR_EMAIL@gmail.com",
    to: email,
    subject: "Form Submission",
    text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${message}
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send("Email sent successfully!");
  } catch (err) {
    res.send("Error sending email");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
