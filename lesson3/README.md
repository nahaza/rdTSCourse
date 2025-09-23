# I) Create new project like lesson3 (Variables, operators, decision tries)

1. Run in terminal

```
npm init
```

2. Install eslint

```
npm i -D @eslint/js eslint globals eslint-plugin-unicorn @stylistic/eslint-plugin prettier
```

3. Put eslint.config.mjs and .prettierrc into your base directory.
   You can add a script to your package.json

```
"scripts": {
  "lint": "eslint .",
}
```

**Alternatively**, just copy the content of this folder lesson3 without src into your project folder and run

```
npm i
```

and start coding

4. Run lint verification

```
npm run lint
```

# II) Run current project lesson3

1. Go to project directory

```
cd lesson3
```

2. Install packages: run in terminal

```
npm install
```

3. Run all lesson3 files

```
npm run lesson3
```

or run particular file

```
node src/decision-tree.js
```
