This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) that uses the <a href="https://balkan.app/FamilyTreeJS">Balkan FamilyTreeJS</a> library.

## Getting Started

1. Fork this repo and clone your fork onto your local device:
<img width="1138" height="513" alt="image" src="https://github.com/user-attachments/assets/3073f9e9-641c-4e4f-8651-ceb17bb796e5" />

2. This project relies on dependency files called 'node modules'. To install these, ensure you have first <a href="https://docs.npmjs.com/downloading-and-installing-node-js-and-npm">installed Node.js and npm (Node package manager)</a>.

3. Once you have installed Node.js and npm, open your terminal and cd into your local clone of the forked repo from step 1. Then, to download the dependency files, run `npm install`.

4. After this, you should be able to start up the development server by running `npm run dev`.

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

**Note:** you will likely see a dummy family tree that looks as follows as you have not yet configured the data for your family tree. See the next section for how to do this.

To ensure everything is working properly, you can play around with the dummy family tree.
<img width="1776" height="802" alt="image" src="https://github.com/user-attachments/assets/b2814f99-1acc-4ad7-bc7d-2f9fc852b48a" />

Try clicking this button to expand a different side of the family:
<img width="1175" height="609" alt="image" src="https://github.com/user-attachments/assets/17bde60f-632b-4894-9394-1dffc6b7762c" />

You can also click on any person's box to view their biography:
<img width="1175" height="609" alt="image" src="https://github.com/user-attachments/assets/977e47ff-2fc6-4ca9-b6f3-f99c80f7c43f" />
<img width="1888" height="748" alt="image" src="https://github.com/user-attachments/assets/faf2fa18-088b-4c6b-b722-c02404804ff7" />

To go back to the main family page, click the arrow in the top-left corner. Don't use your browser's back button: this is a single-page application, not a set of separate web pages, so the back button won't return you to the main page.
<img width="1888" height="748" alt="image" src="https://github.com/user-attachments/assets/427cc0d7-876e-4521-b17b-920119bd2308" />

## Configuring your family tree data

There are 3 formats you can store your family data in: 
- Excel file
- JSON file
- SQL database

If you are just starting to collect information on your family and you will be actively updating it, I recommend first storing it in an Excel file so you can easily edit it.

To keep your family data private and prevent uploading it to GitHub if you ever push changes to the repo, you should store your family data outside of the repository folder.

### Excel File
1. Feel free to copy the example Excel file in `data\family.xlsx` or create your own somewhere outside the repository.
2. In the repo's root, create a `.env` file and write:
```
FAMILY_EXCEL_PATH=<path-to-family-excel-file>
```

This will allow the code to know where your family data is stored so it can parse and display it.

#### The Rules
Your Excel file should contain the following column headers and an example can be found in `data\family.xlsx`.
<img width="1849" height="117" alt="image" src="https://github.com/user-attachments/assets/8eccf90a-3862-424e-a952-342534d9184a" />

You can leave most columns blank if needed. However, every person must have an `id` and at least one of `mid`, `fid` or `pids` must be non-blank so that the person can be connected to the tree.
- mid = Mother ID
- fid = Father ID
- pids = Partner IDs

Both `mid` and `fid` are stored as singular numbers corresponding to the `id` value of the mother/father, whereas `pids` can either be a singular number or a list of numbers separated either by `,`, `;` or a space (` `). For example, `4,7`, `4; 7` or `4 7`.


### JSON file
The JSON file follows the same rules as in the Excel file. There is an example in the repo in `data/family.json`. Feel free to copy this file somewhere outside the repository and link by writing the following line in your `.env` file:
```
FAMILY_JSON_PATH=<path-to-family-json-file>
```

### SQL Database
I recommend using a PostgreSQL database. In the `.env` file, you can link the database by adding the following line. 
```
DATABASE_URL=postgres://myuser:mypassword@localhost:5432/my_app_db
```
**Note:** You can choose any SQL database, not just PostgreSQL, just make sure to search up the right link format to use instead of the above link.

You can architect any way of storing and modularizing your data as long as in the end, the Next.js app just has to call a single table or virtual table. In `app/api/tree/route.ts`, you'll see the line `const result = await pool.query("SELECT * FROM balkan_nodes");` which grabs all rows from the `balkan_nodes` virtual table. If you choose a different name, you only have to edit this line to replace `balkan_nodes` with the new name.

## Editing the code
If you want to edit the front-end display logic, you can start with: `components/FamilyTree.tsx` and `components/PersonSidePanel.tsx`. To edit the biography page display: `components/PersonSidePanel.module.css` files.

To edit the API connections, start with `app/api/tree/route.ts`.

This web app relies on the <a href="https://balkan.app/FamilyTreeJS">Balkan FamilyTreeJS library</a> to map the tabular family data into a family tree. If you would like to edit the family tree display style, you may have to look into this library's documentation.

The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
