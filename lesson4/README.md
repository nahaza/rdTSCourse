# I) Create new project like lesson4 (Loops, arrays, objects)

1. Run in terminal:

```
npm init
```

2. Install eslint:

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

**Alternatively**, just copy the content of this folder lesson4 without src into your project folder and run

```
npm i
```

and start coding

4. Run lint verification:

```
npm run lint
```

# II) Run current project lesson4

1. Go to project directory:

```
cd lesson4
```

2. Install packages:

```
npm install
```

3. Run all lesson4 files:

```
npm run lesson4
```

or run particular file:

```
node src/decision-tree.js
```
