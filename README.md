# 🏦 Loan Calculator

A simple, clean web-based **EMI (Equated Monthly Installment) calculator** built with vanilla HTML, CSS, and JavaScript. Enter your loan amount, interest rate, and repayment period to instantly calculate your monthly payment.

---

## 📸 Preview

> Open `index.html` in any modern browser — no installation or build step needed.

---

## ✨ Features

- 💰 Calculate monthly EMI based on loan amount, interest rate, and duration
- 🎨 Clean, centered UI with a purple-themed card layout
- ⚡ Instant results on button click — no page reload
- ♿ Accessible form with proper `<label>` associations, `title`, and `placeholder` attributes

---

## 🗂️ Project Structure

```
Loan_calculaore/
├── index.html   # Main HTML structure & form
├── style.css    # Styling (flexbox layout, color theme)
├── index.js     # EMI calculation logic
└── README.md    # Project documentation
```

---

## 🚀 Getting Started

1. **Clone or download** this repository.
2. Open `index.html` directly in your browser:
   ```
   Double-click index.html  →  Opens in default browser
   ```
   No server, no dependencies, no build tools required.

---

## 🧮 How It Works

The EMI is calculated using the following formula:

```
Interest   = (Loan Amount × (Interest Rate / 100)) / Months
Monthly EMI = (Loan Amount / Months) + Interest
```

### Example

| Field         | Value     |
|---------------|-----------|
| Loan Amount   | ₹10,000   |
| Interest Rate | 5%        |
| Months        | 12        |
| **Monthly EMI** | **₹875.00** |

---

## 🛠️ Built With

| Technology | Purpose              |
|------------|----------------------|
| HTML5      | Page structure & form |
| CSS3       | Layout & styling (Flexbox) |
| JavaScript | EMI calculation logic |

---

## 📌 Usage

1. Enter the **Loan Amount** (e.g., `10000`)
2. Enter the **Interest Rate %** (e.g., `5.5`)
3. Enter the **Months to pay** (e.g., `12`)
4. Click the **Calculate** button
5. Your **Monthly EMI** will be displayed below the button

---

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements such as:
- Adding compound interest calculation
- Currency formatting
- Amortization schedule table
- Responsive design for mobile

---

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).
