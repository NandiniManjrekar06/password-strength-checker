# Password Strength Checker Web Application

A lightweight Python Flask and JavaScript web application that evaluates password strength in real time via a `POST /check` API endpoint while keeping all checks strictly in memory.

## Features
- **Rule-Based Strength Evaluation (`rate_password()`)**: Evaluates minimum length (8+ characters), mixed uppercase/lowercase letters, numeric digits, and special characters to classify passwords as **Weak**, **Moderate**, or **Strong**.
- **Async Client-Server API (`POST /check`)**: Uses `fetch()` to send JSON payloads and update the UI without reloading the page.
- **Show / Hide Password Toggle**: Lets users toggle input visibility while testing passwords.
- **Light & Dark Theme Persistence**: Saves user theme preference in `localStorage`.
- **In-Memory Processing**: Passwords are never written to disk, logs, or a database.

## Setup & Run

```bash
pip install -r requirements.txt
python app.py