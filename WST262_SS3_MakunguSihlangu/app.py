from flask import Flask, request, jsonify, render_template
import os
import json
import datetime  # ✅ Fix: Missing import

app = Flask(__name__)

# Configure upload folder for contact form submissions
UPLOAD_FOLDER = 'data/submissions'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/')
def home():
    return "Flask server is running"

@app.route('/api/contact', methods=['POST'])
def handle_contact():
    try:
        data = request.get_json()

        # Validate required fields
        required_fields = ['name', 'surname', 'email', 'course', 'message']
        for field in required_fields:
            if not data.get(field):  # ✅ Slightly cleaner way to check
                return jsonify({'error': f'Missing required field: {field}'}), 400

        # Create a submission object
        submission = {
            'first_name': data['name'],
            'last_name': data['surname'],
            'email': data['email'],
            'course_interest': data['course'],
            'message': data['message'],
            'timestamp': datetime.datetime.now().isoformat()
        }

        # Save submission to a file
        filename = f"submission_{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)

        with open(filepath, 'w') as f:
            json.dump(submission, f, indent=2)

        return jsonify({'message': 'Contact form submitted successfully'}), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)
