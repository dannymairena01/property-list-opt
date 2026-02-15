# Property Listing Optimizer 🏡✨

> **Transform basic property details into emotionally compelling, SEO-optimized descriptions that sell lifestyles, not just houses.**

A modern React application empowering real estate agents to generate high-quality listing descriptions in seconds using AI.

![Property Listing Optimizer Preview](./public/preview.png)
*(Note: Add a screenshot of the app here if available, or remove this line)*

## 🚀 Features

-   **AI-Powered Optimization**: Uses OpenAI (GPT-4o/GPT-3.5) to rewrite dull descriptions into engaging narratives.
-   **Smart Inputs**: Dedicated fields for essential details (Bedrooms, Bathrooms, Sqft, Location, Price) ensuring the AI has full context.
-   **SEO-Ready**: Automatically integrates location-based keywords to improve search visibility.
-   **Side-by-Side Comparison**: Instantly compare your original input with the polished result.
-   **One-Click Copy**: Easily copy the generated description to your clipboard for immediate use on MLS, Zillow, or social media.
-   **Responsive Design**: Fully functional on desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

-   **Frontend**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **AI Integration**: [OpenAI API](https://openai.com/)

## 🏁 Getting Started

### Prerequisites

-   Node.js (v16+)
-   npm or yarn
-   An OpenAI API Key

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/dannymairena01/property-list-opt.git
    cd property-list-opt
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment**
    - Create a `.env` file in the root directory (copy from `.env.example`).
    - Add your OpenAI API Key:
    ```env
    VITE_OPENAI_API_KEY=sk-your-api-key-here
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

## 💡 How to Use

1.  **Enter Property Details**: Fill in the number of bedrooms, bathrooms, square footage, and price.
2.  **Add Description**: Paste your rough notes or basic description in the text area (e.g., "Big backyard, close to schools, new kitchen").
3.  **Specify Location**: content is optimized for the specific neighborhood or city.
4.  **Click "Optimize Listing"**: Watch as the AI transforms your inputs into a professional listing.
5.  **Copy & Publish**: Use the copy button to grab the text and post your listing!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
