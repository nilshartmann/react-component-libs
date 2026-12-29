# React (Component) libraries

Source code for my list of [React component libraries](https://react-libs.nilshartmann.net/), that was
previously a simple list in a [GitHub Gist](https://gist.github.com/nilshartmann/decb10d37a76ae3ab58f0c7755beb038).

## Contributing

If you like to add some libs, please feel free to add a PR (modify `data/components.txt`, see below) or open an issue.

### `components.txt`

The file `data/components.txt` contains the list of components. Each entry is separated by three dashes (`---`) and
contains four keys:

- `Name`: Readable, "official" name of the library. Used to sort the libraries
- `URL`: URL of the libraries homepage or GitHub repo
- `Category`: Used to group components in to several categories and provide filtering for them. You can just re-use on of the existing categories. Please copy+paste to avoid typos, as the categories are not checked against misspellings (and different spellings lead to different categories...)
- `Tags`: Not used yet. If you want, you can use the field to add comma separated tags that I will later use for more filtering.
- `Description`: Short description of the library. Can contain markdown code and can be split up into multiple lines.

Libraries that are discontinued, archived or gone are moved to `data/components-archived.txt` (same format). They are
listed on the "Archived libraries" page.

The file [`llms.txt`](https://react-libs.nilshartmann.net/llms.txt) is generated from both files during the build.

Please also do not forget to add your name and link to `data/contributors.txt`!

## Development

The site is built with [TanStack Start](https://tanstack.com/start) and prerendered to static files, so no server is
needed to host it.

- `pnpm dev`: starts the development server on port 3300. Restart it after changing one of the files in `data`.
- `pnpm build`: builds the site. The static files are written to `dist/client`.
- `pnpm start`: serves the static files from `dist/client` locally.

# Contact

If you have questions or comments (or need React consulting 😇), you can [contact me](https://nilshartmann.net) or find me
on [Bluesky](https://bsky.app/profile/nilshartmann.net) and [Mastodon](https://norden.social/@nilshartmann)
