# init project

```
npm init
```

# js-eslint-config

Recommended config from me for programming on a JavaScript
In order to use this config you have to install the following NPM packages

```
npm i -D @eslint/js eslint globals eslint-plugin-unicorn @stylistic/eslint-plugin prettier
```

Then put eslint.config.mjs and .prettierrc into your base directory.
You can add a script to your package.json

```
"scripts": {
  "lint": "eslint .",
}
```

**Alternatively**, just copy the content of this folder into your project folder and run

```
npm i
```

and start coding

# run script - enter to console

Run lint verification

```
npm run lint
```

Run lesson3 files

```
npm run lesson3
```
