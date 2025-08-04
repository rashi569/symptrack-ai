from flask import Flask
from dotenv import load_dotenv
import os

load_dotenv()  # Loads variables from .env into os.environ

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')

@app.route('/')
def home():
    return "Backend running with env ✅"

if __name__ == '__main__':
    app.run(debug=True)