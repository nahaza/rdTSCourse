console.log('\n============================= Promises ============================:');

function getArticlesByTagIndex(tagIndex) {
    getTags(tagIndex).then((tag) => {
        console.log(`Articles for tag: ${tag}`);
        getArticlesByTag(tag).then((articles) => {
            console.log(articles);
        });
    });
}

function getTags(tagIndex) {
    return fetch('https://conduit-api.learnwebdriverio.com/api/tags/')
        .then((response) => response.json())
        .then((body) => {
            return body.tags[tagIndex];
        });
}

function getArticlesByTag(tag) {
    return fetch(`https://conduit-api.learnwebdriverio.com/api/articles?tag=${tag}`)
        .then((response) => response.json())
        .then((body) => {
            return body.articles;
        });
}

getArticlesByTagIndex(0);
