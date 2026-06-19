from pymongo import MongoClient, ASCENDING
import logging

class Database:
    def __init__(self):
        self.client = None
        self.db = None

    def init_app(self, app):
        """Initialize connection with Flask app configuration."""
        mongo_uri = app.config.get("MONGO_URI", "mongodb://localhost:27017")
        db_name = app.config.get("MONGO_DB_NAME", "cryptoknights")
        
        logging.info(f"Connecting to MongoDB at {mongo_uri}, database: {db_name}")
        self.client = MongoClient(mongo_uri)
        self.db = self.client[db_name]
        
        self.setup_indexes()

    def setup_indexes(self):
        """Create database indexes for performance and constraints."""
        if self.db is None:
            return
            
        # Users Collection Indexes
        self.db["users"].create_index("email", unique=True)
        
        # Shares Collection Indexes
        self.db["shares"].create_index([("imageId", ASCENDING), ("receiverId", ASCENDING)])
        self.db["shares"].create_index("hash")
        
        # Images Collection Indexes
        self.db["images"].create_index("creatorId")
        
        # Logs Collection Indexes
        self.db["logs"].create_index("userId")
        self.db["logs"].create_index("timestamp")

db = Database()
