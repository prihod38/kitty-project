import * as express from "express";
import * as fetch from "node-fetch";

const app = express();
const port: number = 3000;
const backendUrl = "http://backend:8000";

app.get('/', async (req, res) => {
    try {
        const cat_data = await fetch.default(`${backendUrl}/cat_get`);
        const cat_url = await cat_data.text();

        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>КОТИКИ В МИР</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    margin: 50px;
                }
                img {
                    max-width: 500px;
                    border-radius: 15px;
                }
                a {
                    display: inline-block;
                    margin-top: 20px;
                    padding: 10px 20px;
                    background: #3498db;
                    color: white;
                    text-decoration: none;
                    border-radius: 25px;
                }
            </style>
        </head>
        <body>
            <h1>🐱 КОТИКИ В МИР 🐱</h1>
            <img src="${cat_url}" alt="Случайный котик">
            <br>
            <a href="/">Получить другого котика!</a>
        </body>
        </html>
        `;

        res.send(html);
    } catch (error) {
        res.send('<h1>Ошибка загрузки котика</h1><a href="/">Попробовать снова</a>');
    }
});

app.listen(port, () => {
    console.log(`Frontend app listening on port ${port}`);
});