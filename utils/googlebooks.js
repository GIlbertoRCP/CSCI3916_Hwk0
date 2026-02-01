const axios = require('axios')

module.exports = async (phrase) => {
    const results = await axios.get('https://openlibrary.org/search.json', {
        params: {
            title: phrase,
            limit: 20 
        }
    })
    //filter to keep just books with "turing in the title"
    const cleanDocs = (results.data.docs || []).filter(doc => {
        return doc.title && doc.title.toLowerCase().includes(phrase.toLowerCase());
    });

    const googleStyleItems = cleanDocs.map(doc => ({
        id: doc.key,
        volumeInfo: {
            title: doc.title,
            authors: doc.author_name || ["Unknown Author"],
            description: doc.first_sentence ? doc.first_sentence[0] : "Description not available"
        }
    }));

    var formattedObj = {
        data: {
            items: googleStyleItems, 
            kind: "books#volumes",
            totalItems: googleStyleItems.length
        },
        status: results.status,
        statusText: results.statusText,
        headers: results.headers,
        requestHeader: results.config.headers
    }

    // 5. Return as STRING (Matches your original file structure)
    return JSON.stringify(formattedObj);
}