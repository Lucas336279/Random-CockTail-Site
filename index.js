import express from 'express';
import axios from 'axios';
import bodyParser from 'body-parser';

const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) =>{

    const result = await axios("https://www.thecocktaildb.com/api/json/v1/1/random.php")
    res.render("index.ejs", {"result": result.data.drinks[0]});
});


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})