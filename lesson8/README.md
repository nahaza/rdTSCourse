# I) Create new project like lesson8 (Interfaces, classes)

1. Run in terminal:

```
npm init
```

2. Install Typescript

```
npm install typescript --save-dev
npx tsc --init
```

3. Install eslint:

```
npm i -D typescript ts-node eslint typescript-eslint @eslint/js @typescript-eslint/eslint-plugin @stylistic/eslint-plugin @stylistic/eslint-plugin-ts eslint-plugin-prettier eslint-plugin-unicorn prettier globals ts-node
```

4. Put eslint.config.mjs and .prettierrc into your base directory, cope everything from tsconfig.json to your tsconfig.json.
   You can add a script to your package.json

```
"scripts": {
  "lint": "eslint .",
}
```

**Alternatively**, just copy the content of this folder lesson8 without src into your project folder and run

```
npm i
```

and start coding

5. Run lint verification:

```
npx eslint .
```

# II) Run current project lesson8

1. Go to project directory:

```
cd lesson8
```

2. Install packages:

```
npm install
```

3. Run all lesson8 files:

```
npm run lesson8
```

or run particular file:

```
npx ts-node ./scr/index.ts
```
