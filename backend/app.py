from flask import Flask
import random

app = Flask(__name__)

# РАБОЧИЕ ссылки на котов
CAT_URLS = [
    "https://http.cat/200.jpg",
    "https://http.cat/201.jpg",
    "https://http.cat/202.jpg",
    "https://http.cat/204.jpg",
    "https://http.cat/206.jpg",
    "https://http.cat/301.jpg",
    "https://http.cat/302.jpg",
    "https://http.cat/400.jpg",
    "https://http.cat/401.jpg",
    "https://http.cat/403.jpg",
    "https://http.cat/404.jpg",
    "https://http.cat/418.jpg",
    "https://http.cat/500.jpg",
    "https://http.cat/502.jpg",
    "https://http.cat/503.jpg"
]

@app.route('/cat_get')
def get_cat():
    cat_url = random.choice(CAT_URLS)
    print(f"Returning: {cat_url}")
    return cat_url

if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=8000)