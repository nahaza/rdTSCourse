console.log('\n============================= Try-Catch ============================:');

const validUrl = 'https://conduit-api.learnwebdriverio.com/api/articles?tag=demo';
const urlWithInvalidPath1 = 'https://conduit-api.learnwebdriverio.com/api/article?tag=demo';
const urlWithInvalidPath2 = 'https://conduit-api.learnwebdriverio.com/api/article?tags=demo';
const nonExistentDomain = 'https://conduit2-api.learnwebdriverio.com/api/article?tags=demo';
const validUrlWithZeroArticles = 'https://conduit-api.learnwebdriverio.com/api/articles?tag=sd8787wfddf';

class ErrorInReceivedResponse extends Error {
    constructor(message) {
        super(message);
        this.name = 'Error in received response';
    }
}

class InputValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'Input validation error';
    }
}

async function getArticlesWithTwoAttempts({ url = urlWithInvalidPath1, secondUrl, attempt = 1 }) {
    try {
        const articles = await getArticlesList(url);
        console.log(`Articles from ${url} endpoint: ${JSON.stringify(articles)}. Attempt: ${attempt}`);
    } catch (error) {
        console.log(`Request to ${url} failed on Attempt: ${attempt}: ${error.message}`);
        await throwErrorIfNotErrorStatusCode(error, 404);
        attempt++;

        if (attempt <= 2) {
            if (!secondUrl) {
                throw new InputValidationError('Param secondUrl is not provided for the second attempt.');
            }

            console.log('Try with the second URL');
            await getArticlesWithTwoAttempts({ url: secondUrl, attempt });
        } else {
            throw new ErrorInReceivedResponse('Fetching articles failed or returned invalid data. No attempts left. Ask admin for help.');
        }
    }
}

async function getArticlesList(url) {
    const response = await fetch(url);
    const body = await response.json();

    if (!response.ok || !body?.articles || body?.articles?.length === 0) {
        throw new ErrorInReceivedResponse(`Status code: ${response.status}, body: ${JSON.stringify(body)}`);
    }

    return body.articles;
}

async function throwErrorIfNotErrorStatusCode(error, expectedStatusCode) {
    if (!error?.message.includes(`Status code: ${expectedStatusCode}`)) {
        throw error;
    }
}

const testData = [
    { url: validUrl },
    { url: urlWithInvalidPath1 },
    { url: urlWithInvalidPath1, secondUrl: validUrl },
    { url: urlWithInvalidPath1, secondUrl: urlWithInvalidPath2 },
    { url: urlWithInvalidPath1, secondUrl: nonExistentDomain },
    { url: urlWithInvalidPath1, secondUrl: validUrlWithZeroArticles }
];

(async (testData) => {
    for (const data of testData) {
        console.log('-----------------------------------');
        console.log(`Test data: ${JSON.stringify(data)}`);
        await getArticlesWithTwoAttempts(data).catch((error) => {
            console.log(`${error.stack}`);
        });
    }
})(testData);
