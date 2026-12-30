
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

API_URL = "https://fastapi-getinfo.onrender.com/api/contact"

@app.route("/")
def contact():
    return render_template("contact.html")


@app.route("/submit-contact", methods=["POST"])
def submit_contact():

    data = request.get_json()

    payload = {
        "fullName": data.get("fullName"),
        "gender": data.get("gender"),
        "dateOfBirth": data.get("dateOfBirth"),
        "profession": data.get("profession"),
        "collegeName": data.get("collegeName"),
        "professionDescription": data.get("professionDescription"),
        "contactNumber": data.get("contactNumber"),
        "contactAddress": data.get("contactAddress")
    }

    try:
        print("Payload ", payload)
        print("API URL ", API_URL)
        
        response = requests.post(
            API_URL,
            json=payload,
            timeout=15
        )

        response.raise_for_status()

        return jsonify({
            "success": True,
            "message": "Contact submitted successfully!"
        }), 200

    except requests.RequestException as e:
            
        return jsonify({
            "success": False,
            "message": "Unable to submit contact details."
        }), 502


if __name__ == "__main__":
    app.run(debug=True)
