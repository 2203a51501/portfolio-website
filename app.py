from flask import Flask, render_template, request, jsonify, redirect
import json
import os

# Bulletproof base directory — always resolves relative to this file
BASE_DIR = os.path.abspath(os.path.dirname(__file__))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, 'templates'),
    static_folder=os.path.join(BASE_DIR, 'static')
)

def load_data(filename):
    filepath = os.path.join(BASE_DIR, 'data', filename)
    with open(filepath, 'r', encoding='utf-8') as f:
        return json.load(f)

@app.route('/')
def index():
    profile = load_data('profile.json')
    skills = load_data('skills.json')
    projects = load_data('projects.json')
    experience = load_data('experience.json')
    return render_template('index.html', profile=profile, skills=skills, projects=projects, experience=experience)

@app.route('/projects')
def projects_redirect():
    return redirect('/#projects')

@app.route('/about')
def about_redirect():
    return redirect('/#about')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        try:
            data = request.get_json() or {}
            name = data.get('name', '')
            email = data.get('email', '')
            message = data.get('message', '')
            # Print to server log for demonstration
            print(f"New message from {name} ({email}): {message}")
            return jsonify({'status': 'success', 'message': 'Thank you! Your message has been received successfully.'})
        except Exception as e:
            return jsonify({'status': 'error', 'message': f'Error sending message: {str(e)}'}), 400
    return redirect('/#contact')

@app.route('/api/projects')
def api_projects():
    all_projects = load_data('projects.json')
    tag = request.args.get('tag')
    if tag:
        all_projects = [p for p in all_projects if tag.lower() in [t.lower() for t in p.get('tags', [])]]
    return jsonify(all_projects)

if __name__ == '__main__':
    # Render environments override this, but fall back to debug=False for safety
    app.run(debug=False, host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))
