const express = require('express');
const app = express();
const port = 3000;  

const pageHits = {
    'index' :0,
    'page1' :0,
    'page2' :0
};

app.use(express.static('public'));

app.get('/hits/:page', (req, res)=> {
    const pageId = req.params.page;

    if (pageHits[pageId] !== undefined){
        pageHits[pageId]++;

        res.json({count: pageHits[pageId]});
    } else{
        res.status(404).json({error: 'Page not found'});
    }
    

});

app.listen(port,() =>{
    console.log(`Server is running on http://localhost:${port}`);
});