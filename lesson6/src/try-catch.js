console.log('\n============================= Try-Catch ============================:');

const validUrl = 'https://conduit-api.learnwebdriverio.com/api/articles?tag=demo';
const invalidUrl1 = 'https://conduit-api.learnwebdriverio.com/api/article?tag=demo';
const invalidUrl2 = 'https://conduit-api.learnwebdriverio.com/api/article?tags=demo';

async function getArticlesWithTwoAttempts({ url = invalidUrl1, secondUrl, run = 1 }) {
    try {
        const articles = await fetchArticles(url);
        console.log(`Articles from ${url} endpoint: ${JSON.stringify(articles)}. Run: ${run}`);
    } catch (error) {
        console.log(`${error.message}. Run: ${run}`);
        run++;

        if (run <= 2 && secondUrl) {
            console.log('Try with the second URL');
            await getArticlesWithTwoAttempts({ url: secondUrl, run });
        } else {
            throw new Error('Both requests failed or returned invalid data. Try later');
        }
    }
}

async function fetchArticles(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`\nError fetching articles from ${url}. Status: ${response.status}`);
    } else {
        const body = await response.json();

        if (body?.articles.length === 0) {
            throw new Error(`Error fetching articles from ${url}: Invalid articles response`);
        }

        return body.articles;
    }
}

async function run() {
    await getArticlesWithTwoAttempts({ secondUrl: validUrl });
    await getArticlesWithTwoAttempts({ secondUrl: invalidUrl2 });
}

run();
