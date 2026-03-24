import gradio as gr
import time

QUICK_REPLIES = {
    "balance": "To check your balance, go to the **Dashboard** and click the **Balance** card, or open the Balance page from the sidebar menu.",
    "transfer": "To transfer money, go to the **Dashboard** and click **Transfer**. Enter the recipient's email, the amount you wish to send, and click Send.",
    "history": "To view your transaction history, go to the **Dashboard** and click **History**. You can filter by Credits and Debits.",
    "profile": "To view or manage your profile details, navigate to the **Profile** section from the Dashboard.",
    "signup": "To create an account, click **Get Started** on the Welcome page. Make sure to provide a valid email and phone number.",
    "login": "To log in, click **Sign In** and enter your email and password.",
    "security": "BankEasy uses bank-grade security! Your passwords are cryptographically hashed using bcrypt, and your sessions are secured using encrypted JWT cookies.",
    "safe": "Yes, your money is safe! BankEasy uses strict database transaction locks to ensure money is never lost during transfers, and all user sessions are securely authenticated.",
    "features": "BankEasy offers several features:\n- Instant Money Transfers\n- Real-time Balance Checking\n- Detailed Transaction History\n- Secure User Profiles",
}

def respond(message, history):
    # Simulate a quick "AI thinking" delay so it feels natural
    time.sleep(0.8)
    
    msg_lower = message.lower().strip()

    # Check for direct keyword matches
    for keyword, reply in QUICK_REPLIES.items():
        if keyword in msg_lower:
            return reply

    # Greetings
    if any(word in msg_lower for word in ["hi", "hello", "hey", "hola"]):
        return "Hello! Welcome to the BankEasy Assistant. I can help you navigate the app! Try asking me about checking your balance, transferring money, viewing history, or how secure the app is."

    # Thanks
    if any(word in msg_lower for word in ["thank", "thanks", "thx"]):
        return "You're very welcome! Let me know if you need help with anything else. Happy banking!"

    # Fallback
    return (
        "I'm a lightweight assistant, so I'm specifically trained to help you with:\n"
        "- Checking your **balance**\n"
        "- Making a **transfer**\n"
        "- Viewing transaction **history**\n"
        "- App **security** and features\n\n"
        "Try asking me about one of these topics!"
    )

chat = gr.ChatInterface(
    fn=respond,
    title="💳 BankEasy AI Assistant",
    description="Ask me anything about using BankEasy — balance, transfers, history & more!",
    examples=[
        "How do I check my balance?",
        "How can I transfer money?",
        "Show me my transaction history",
        "Is my money safe with BankEasy?",
        "What features does BankEasy offer?",
    ],
)

with gr.Blocks(theme=gr.themes.Soft(primary_hue="teal", secondary_hue="orange")) as demo:
    chat.render()

if __name__ == "__main__":
    demo.launch()
