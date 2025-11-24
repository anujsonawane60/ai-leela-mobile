import sys
import os

# Add project root to path so we can import backend modules
project_root = r'G:\Test_Aileela_LMS\ai-leela-web-lms-v2'
backend_dir = os.path.join(project_root, 'backend')

if project_root not in sys.path:
    sys.path.insert(0, project_root)
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

try:
    from backend.app import app, socketio
    from flask_cors import CORS
    
    # Enable CORS for all domains to allow mobile app access
    CORS(app, resources={r"/*": {"origins": "*"}})
    print("Successfully imported app and enabled CORS for mobile.")

    # Write registered routes to a file for easy inspection
    with open("mobile_routes.txt", "w") as f:
        f.write("--- Registered Routes ---\n")
        for rule in app.url_map.iter_rules():
            f.write(f"{rule} -> {rule.endpoint}\n")
        f.write("-------------------------\n")
    print("Routes written to mobile_routes.txt")
except ImportError as e:
    print(f"Error importing backend: {e}")
    print(f"PYTHONPATH: {sys.path}")
    sys.exit(1)

if __name__ == '__main__':
    print("----------------------------------------------------------------")
    print("Starting Backend Server for Mobile Testing")
    print("URL: http://0.0.0.0:5000")
    print("This allows your mobile device to connect via your local IP.")
    print("----------------------------------------------------------------")
    
    # Run with host='0.0.0.0' to expose to network
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)
