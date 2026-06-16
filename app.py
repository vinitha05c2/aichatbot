from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# AI chatbot responses
responses = {
    "hello": "Hi! How can I help you?",
    "hi": "Hello there!",
    "how are you": "I'm fine. Thanks for asking!",
    "your name": "I am an AI Chatbot.",
    "bye": "Goodbye! Have a great day!"
}

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/get", methods=["POST"])
def chatbot():

    user_message = request.form["message"].lower()

    reply = responses.get(user_message,
                          "Sorry, I don't understand that.")

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)