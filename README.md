# Dina Fikru — Personal Portfolio

A personal portfolio with a dark lo-fi aesthetic. This project showcases my work as a Full-Stack Developer, featuring smooth animations, a curated tech stack, and a sleek user experience.


## ✨ Features

- **Loading State**: A minimalist loading animation to set the tone.
- **Dynamic Projects Section**: Showcasing three major projects with detailed descriptions and visual layouts.
- **Interactive Tech Stack**: A curated list of tools I work with, featuring original brand colors and hover effects.
- **Smooth Animations**: Powered by Framer Motion for a fluid, high-end feel.
- **Contact Integration**: Integrated contact form using EmailJS for direct communication.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens.
- **Dark Aesthetic**: A deep charcoal and warm cream palette with subtle purple accents.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Form Handling**: EmailJS
- **Typography**: Inter & Playfair Display (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dayniia/portfolio.git
   ```

2. Navigate to the project directory:
   ```bash
   cd portfolio
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Contact Form Setup (EmailJS)

The contact form uses EmailJS to send emails. To enable it:

1. **Sign up for EmailJS**: Go to [https://www.emailjs.com/](https://www.emailjs.com/) and create a free account.

2. **Add Email Service**:
   - Go to "Email Services" in the dashboard.
   - Click "Add New Service".
   - Choose your email provider (Gmail, Outlook, etc.).
   - Follow the setup instructions.

3. **Create Email Template**:
   - Go to "Email Templates" in the dashboard.
   - Click "Create New Template".
   - Use these template variables:
     - `{{from_name}}` - Sender's name
     - `{{from_email}}` - Sender's email
     - `{{message}}` - Message content
     - `{{to_email}}` - Your email (recipient)
     - `{{reply_to}}` - Reply-to email
   - Set the subject and body of your email template.

4. **Get Your Credentials**:
   - **Service ID**: Found in "Email Services" section.
   - **Template ID**: Found in "Email Templates" section.
   - **Public Key**: Found in "Account" → "General" → "API Keys".

5. Create a `.env` file in the root directory and add your EmailJS credentials:
   ```env
   VITE_EMAIL_SERVICE_ID=your_service_id
   VITE_EMAIL_TEMPLATE_ID=your_template_id
   VITE_EMAIL_PUBLIC_KEY=your_public_key
   ```

### Running Locally

To start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create an optimized production build:
```bash
npm run build
```

## 📄 License

[MIT License](LICENSE).

---

Designed and built by [Dina Fikru](https://github.com/dayniia).
