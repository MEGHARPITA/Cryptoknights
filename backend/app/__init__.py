import os
from flask import Flask
from flask_cors import CORS
from config import Config
from app.models.database import db

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)
    
    # Initialize CORS
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    
    # Initialize Database
    db.init_app(app)
    
    # Register Route Blueprints (from routes folder)
    from app.routes.auth_routes import auth_bp
    from app.routes.sharing_routes import sharing_bp
    from app.routes.logs_routes import logs_bp
    
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(sharing_bp, url_prefix="/api/shares")
    app.register_blueprint(logs_bp, url_prefix="/api/logs")
    
    @app.route("/health")
    def health_check():
        return {"status": "healthy", "service": "CryptoKnights Backend (MVC)"}, 200
        
    return app
