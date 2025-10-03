console.log('\n============================= Async/Await ============================:');

async function getArticlesByTagIndex(tagIndex) {
    const tag = await getTags(tagIndex);
    console.log(`Articles for tag: ${tag}`);
    const articles = await getArticlesByTag(tag);
    console.log(articles);
}

async function getTags(tagIndex) {
    const response = await fetch('https://conduit-api.learnwebdriverio.com/api/tags/');
    const body = await response.json();
    return body.tags[tagIndex];
}

async function getArticlesByTag(tag) {
    const response = await fetch(`https://conduit-api.learnwebdriverio.com/api/articles?tag=${tag}`);
    const body = await response.json();
    return body.articles;
}

getArticlesByTagIndex(0);
