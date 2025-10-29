# I) Create new project like lesson13 (integration and contract testing)

1. Run in terminal:

```
npm init
```

2. Install Typescript, Pact, newman

```
npm install typescript --save-dev
npx tsc --init
npm i -D @pact-foundation/pact
npm install -g newman
```

3. Install eslint:

```
npm i -D typescript ts-node eslint typescript-eslint @eslint/js @typescript-eslint/eslint-plugin @stylistic/eslint-plugin @stylistic/eslint-plugin-ts eslint-plugin-prettier eslint-plugin-unicorn prettier globals ts-node
```

4. Put eslint.config.mjs, .prettierrc, .mocharc.json into your base directory, cope everything from tsconfig.json to your tsconfig.json.
   You can add a script to your package.json

```
"scripts": {
  "lint": "eslint .",
}
```

**Alternatively**, just copy the content of this folder lesson13 without src into your project folder and run

```
npm i
```

and start coding

5. Run lint verification:

```
npx eslint .
```

# II) Run The Cat API integration tests for https://developers.thecatapi.com/

1. Get your API key from [The Cat API](https://thecatapi.com/signup)

2. Place as CAT_API_KEY in file `.env` with your actual API key to use in newman run or place as 'api-key' in collection Postman variable

3. Run cat api tests:

```
npm run catApiTest
```

# III) PACT Tests for https://petstore.swagger.io/#/store/getOrderById:

1. Run pact tests

```
npm test
```

2. After running file lesson14/pacts/PetStoreConsumer-PetStoreProvider.json is created
