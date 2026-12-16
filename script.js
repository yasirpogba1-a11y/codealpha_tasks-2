
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");
const clearBtn = document.getElementById("clearBtn");
const chatArea = document.getElementById("chatArea");
const quickButtons = document.querySelectorAll(".quick-btn");

// ===================================
//  HelpFlow AI | Intelligent Customer Support DATABASE
// ===================================

const faqs = [
    {
        category: "Company",
        keywords: ["company", "business", "about us", "who are you"],
        answer: "We are a customer-focused business providing digital solutions and professional services to help our customers succeed."
    },
    {
        category: "Company History",
        keywords: ["company history", "when founded", "when started", "history of company"],
        answer: "Our company was established to provide reliable services and solutions to customers. Please contact our team for more information about our history."
    },
    {
        category: "Services",
        keywords: ["service", "services", "offer", "provide", "what do you do"],
        answer: "We offer website development, software solutions, technical support, and digital services to help businesses grow."
    },
    {
        category: "Products",
        keywords: ["product", "products", "catalog", "available items"],
        answer: "We provide a range of products and solutions. Contact our team to learn more about available products."
    },
    {
        category: "Working Hours",
        keywords: ["working hours", "opening hours", "business hours", "when open", "when close"],
        answer: "Our working hours are Monday to Saturday, from 8:00 AM to 6:00 PM."
    },
    {
        category: "Contact",
        keywords: ["contact", "phone number", "email address", "reach you", "telephone"],
        answer: "You can contact our support team at support@example.com or call us during working hours."
    },
    {
        category: "Location",
        keywords: ["location", "address", "where located", "office location"],
        answer: "Our main office is located in Mogadishu, Somalia."
    },
    {
        category: "Pricing",
        keywords: ["price", "prices", "cost", "how much", "quotation"],
        answer: "Our prices depend on the service or product you choose. Please contact our team for a quotation."
    },
    {
        category: "Payment",
        keywords: ["payment", "pay", "paying", "payment methods", "money"],
        answer: "For payment information, please contact our customer support team. They will guide you through the available payment options."
    },
    {
        category: "Orders",
        keywords: ["order", "orders", "place order", "purchase", "buy"],
        answer: "You can place an order by contacting our team and providing the details of the product or service you need."
    },
    {
        category: "Delivery",
        keywords: ["delivery", "shipping", "deliver", "shipment"],
        answer: "Delivery availability and estimated time depend on your location and the product ordered."
    },
    {
        category: "Tracking",
        keywords: ["track order", "tracking", "order status", "where is my order"],
        answer: "To check your order status, please contact our support team with your order reference number."
    },
    {
        category: "Registration",
        keywords: ["register", "registration", "sign up", "create account"],
        answer: "To create an account, visit our registration page and complete the required information."
    },
    {
        category: "Login",
        keywords: ["login", "log in", "sign in", "access account"],
        answer: "Visit the login page and enter your registered email and password to access your account."
    },
    {
        category: "Password",
        keywords: ["password", "forgot password", "reset password", "change password"],
        answer: "If you forgot your password, use the Forgot Password option on the login page to reset it."
    },
    {
        category: "Refund",
        keywords: ["refund", "money back", "return money", "reimbursement"],
        answer: "Refund requests are reviewed according to our refund policy. Please contact customer support for assistance."
    },
    {
        category: "Cancellation",
        keywords: ["cancel order", "cancellation", "cancel booking"],
        answer: "To cancel an order or booking, contact our support team as soon as possible."
    },
    {
        category: "Support",
        keywords: ["support", "help", "problem", "technical issue", "assistance"],
        answer: "Our customer support team is ready to help. Please describe your issue so we can guide you."
    },
    {
        category: "Security",
        keywords: ["security", "secure", "safe", "data protection"],
        answer: "We take customer privacy and data security seriously. Please contact our team for more information about our security practices."
    },
    {
        category: "Privacy",
        keywords: ["privacy", "personal information", "my data", "data privacy"],
        answer: "We respect customer privacy and aim to protect personal information. Please review our privacy policy for further details."
    },
    {
        category: "Careers",
        keywords: ["job", "jobs", "career", "employment", "vacancy"],
        answer: "For career opportunities, please contact our team or check our official website for available positions."
    },
    {
        category: "Languages",
        keywords: ["language", "languages", "speak english", "speak somali"],
        answer: "Our support team can assist customers in English. Contact us to confirm additional language support."
    }
];

// ===================================
// NORMALIZE USER QUESTIONS
// ===================================

function normalizeText(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

// ===================================
// FIND THE BEST FAQ ANSWER
// ===================================

function getBotResponse(question) {

    const text = normalizeText(question);

    if (!text) {
        return "Please type a question so I can help you.";
    }

    // Greetings

    const greetings = [
        "hello", "hi", "hey",
        "good morning", "good afternoon",
        "good evening"
    ];

    if (greetings.some(word => text === word)) {
        return "Hello! 👋 Welcome to our FAQ Assistant. How can I help you today?";
    }

    // Thanks

    if (["thank you", "thanks", "thank you very much"].includes(text)) {
        return "You're very welcome! 😊 I'm happy to help you.";
    }

    // Goodbye

    if (["bye", "goodbye", "see you"].includes(text)) {
        return "Goodbye! 👋 Thank you for contacting us. Have a wonderful day!";
    }

    // Search database and calculate matching score

    let bestMatch = null;
    let highestScore = 0;

    for (const faq of faqs) {

        let score = 0;

        for (const keyword of faq.keywords) {

            const key = normalizeText(keyword);

            if (key.includes(" ")) {
                if (text.includes(key)) {
                    score += 3;
                }
            } else {
                if (text.split(" ").includes(key)) {
                    score += 1;
                }
            }
        }

        if (score > highestScore) {
            highestScore = score;
            bestMatch = faq;
        }
    }

    if (bestMatch && highestScore > 0) {
        return bestMatch.answer;
    }

    return "I'm sorry, I couldn't find an answer to that question. 🤔 Please try asking about our services, prices, payments, orders, delivery, registration, or customer support.";
}

// ===================================
// DISPLAY CHAT MESSAGES
// ===================================

function addMessage(text, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message");

    if (sender === "user") {
        messageDiv.classList.add("user-message");
    } else {
        messageDiv.classList.add("bot-message");
    }

    const label = document.createElement("span");
    label.classList.add("message-label");

    label.textContent =
        sender === "user" ? "You" : "FAQ Assistant";

    const messageText = document.createElement("div");
    messageText.textContent = text;

    messageDiv.appendChild(label);
    messageDiv.appendChild(messageText);

    messages.appendChild(messageDiv);

    chatArea.scrollTop = chatArea.scrollHeight;
}

// ===================================
// SEND MESSAGE
// ===================================

function sendMessage(question) {

    const text = question.trim();

    if (!text) return;

    addMessage(text, "user");

    userInput.disabled = true;

    const response = getBotResponse(text);

    setTimeout(() => {

        addMessage(response, "bot");

        userInput.disabled = false;
        userInput.focus();

    }, 500);
}

// ===================================
// FORM SUBMISSION
// ===================================

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const question = userInput.value;

    if (!question.trim()) return;

    sendMessage(question);

    userInput.value = "";

});

// ===================================
// QUICK QUESTIONS
// ===================================

quickButtons.forEach(button => {

    button.addEventListener("click", function() {

        const question = this.dataset.question;

        sendMessage(question);

    });

});

// ===================================
// CLEAR CHAT
// ===================================

clearBtn.addEventListener("click", function() {

    messages.innerHTML = "";

    addMessage(
        "Hello! 👋 Welcome back. How can I help you today?",
        "bot"
    );

});

// ===================================
// INITIAL WELCOME MESSAGE
// ===================================

addMessage(
    "Hello! 👋 Welcome to our  HelpFlow AI | Intelligent Customer Support Ask me anything about our company, services, or customer support.",
    "bot"
);
