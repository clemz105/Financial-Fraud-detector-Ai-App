from flask import Flask
from routes.prediction import prediction_bp
from routes.training import training_bp
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.register_blueprint(prediction_bp, url_prefix='/api/predict')
app.register_blueprint(training_bp, url_prefix='/api/train')

if __name__ == '__main__':
    app.run(debug=True)
