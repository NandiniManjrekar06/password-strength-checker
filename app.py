import string
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)


def rate_password(password: str) -> dict:
    """Evaluate password strength in memory based on length and character diversity."""
    length = len(password)
    has_min_length = length >= 8
    has_upper = any(ch.isupper() for ch in password)
    has_lower = any(ch.islower() for ch in password)
    has_both_cases = has_upper and has_lower
    has_digit = any(ch.isdigit() for ch in password)
    special_chars = set(string.punctuation)
    has_special = any(ch in special_chars for ch in password)

    score = sum([has_min_length, has_both_cases, has_digit, has_special])

    if not password or score <= 1:
        rating = "Weak"
        color = "red"
    elif score in (2, 3):
        rating = "Moderate"
        color = "amber"
    else:
        rating = "Strong"
        color = "green"

    return {
        "rating": rating,
        "color": color,
        "checks": {
            "min_length": has_min_length,
            "length": length,
            "mixed_case": has_both_cases,
            "digit": has_digit,
            "special": has_special,
        },
    }


@app.route("/", methods=["GET"])
def index():
    return render_template("index.html")


@app.route("/check", methods=["POST"])
def check():
    data = request.get_json(silent=True) or {}
    password = data.get("password", "")

    if not isinstance(password, str):
        return jsonify({"error": "Invalid password payload"}), 400

    result = rate_password(password)
    return (
        jsonify(
            {
                "rating": result["rating"],
                "color": result["color"],
                "checks": result["checks"],
            }
        ),
        200,
    )


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000, debug=False)