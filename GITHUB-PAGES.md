# Publish this website with GitHub Pages

1. Sign in to GitHub and create a new PUBLIC repository, for example `for-laad`. Add a README to initialise the main branch. Public repositories support Pages on GitHub Free.
2. Extract LAAD-Proposal-Website.zip. Open the proposal-website folder inside it.
3. In your repository choose Add file > Upload files. Upload the CONTENTS of proposal-website, not the enclosing folder or ZIP. index.html must be at the repository root. Include all three HTML files, both CSS files, app.js, config.js, photos.js, the entire assets folder, and .nojekyll. Keep PHOTO-CREDITS.md. The local server.cjs and START-LOCAL.cmd are unnecessary for hosting.
4. Commit the uploaded files to main.
5. Open Settings > Pages. Under Build and deployment, choose Deploy from a branch, then main and /(root). Save.
6. Wait for the deployment to finish. Settings > Pages will show the live link, usually https://YOUR-USERNAME.github.io/for-laad/ . The Actions tab shows build progress or errors.
7. Open the live URL and check all three pages, images, and buttons. Later, upload changed files to the same paths and commit; Pages republishes them.

Keep filenames and capitalisation unchanged. All asset links are relative, so the site works within a repository subdirectory. No Node server, paid domain, or build command is needed on GitHub Pages.

The published website and files in this public repository are publicly accessible. The site does not save or send her answer; responses are displayed only in her browser.

Official instructions:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages
