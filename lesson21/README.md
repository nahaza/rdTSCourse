# I) Create new project like lesson21 Playwright pages

1. Run in terminal:

```
npm init
```

2. Install Playwright with browsers and dotenv

```
npm init playwright@latest
npm install dotenv
```

3. Install eslint:

```
npm i -D typescript ts-node eslint typescript-eslint @eslint/js @typescript-eslint/eslint-plugin @stylistic/eslint-plugin @stylistic/eslint-plugin-ts eslint-plugin-prettier eslint-plugin-unicorn prettier globals ts-node
```

4. Put eslint.config.mjs, .prettierrc, into your base directory, cope everything from tsconfig.json to your tsconfig.json.
   You can add a script to your package.json

```
"scripts": {
  "lint": "eslint .",
}
```

5. Install ReportPortal agent and add RP_API_KEY as process.env:

```
npm i -D @reportportal/agent-js-playwright
```

**Alternatively**, just copy the content of this folder lesson18 without src into your project folder and run

```
npm i
```

and start coding

6. Run lint verification:

```
npx eslint .
```

# II) Run tests:

```
npm test
```
