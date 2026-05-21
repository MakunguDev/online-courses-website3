from flask import Flask, request, jsonify, render_template, send_from_directory
import os
import json
import datetime

# Initialize Flask app with correct relative paths
app = Flask(__name__, static_folder='public', template_folder='templates')

# Configure upload folder
UPLOAD_FOLDER = 'data/submissions'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Serve static files from /public
@app.route('/public/<path:filename>')
def serve_static(filename):
    return send_from_directory(app.static_folder, filename)

# Main routes
@app.route('/')
def home():
    return render_template('Home Page.html')

@app.route('/about')
def about():
    return render_template('About Us.html')

@app.route('/courses')
def courses():
    return render_template('Courses.html')

@app.route('/contact')
def contact():
    return render_template('Contact Us.html')

# API endpoint
@app.route('/api/contact', methods=['POST'])
def handle_contact():
    try:
        data = request.get_json()

        # Validate required fields
        required_fields = ['name', 'surname', 'email', 'course', 'message']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'Missing required field: {field}'}), 400

        # Create submission
        submission = {
            'first_name': data['name'],
            'last_name': data['surname'],
            'email': data['email'],
            'course_interest': data['course'],
            'message': data['message'],
            'timestamp': datetime.datetime.now().isoformat()
        }

        # Save to file
        filename = f"submission_{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)

        with open(filepath, 'w') as f:
            json.dump(submission, f, indent=2)

        return jsonify({'message': 'Contact form submitted successfully'}), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Create directories if they don't exist
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    os.makedirs('templates', exist_ok=True)
    os.makedirs('public', exist_ok=True)
    
    app.run(host='0.0.0.0', port=5000, debug=True)