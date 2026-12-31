# Property photos

Source: [The Image Serving Process](https://developer.trackhs.com/docs/the-image-serving-process).

Track returns the address of the original file. Some addresses are signed and stop working after 60 minutes. Track does not support showing these addresses directly to visitors and may block sites that do.

## Choose one way

- Use Track's image proxy, which resizes and caches.
- Download the files and serve them yourself.

## Image proxy

Put the size first, then the complete original address, unchanged:

```text
https://img.trackhs.com/{size}/{original address}
```

| Size | Result |
| --- | --- |
| `1200x800` | Fits both dimensions, cropped if needed |
| `500x` | Width 500, height in proportion |
| `x800` | Height 800, width in proportion |
| `500` | Square |

Use three or four sizes across the whole application, so that the cache works. The first load of a new size is slow.

## What Track does not document

- which endpoints return signed addresses; look for a signature or expiry in the address itself
- other proxy options, such as format or quality
- how long the proxy keeps a file

## Rules

- Never store a signed address for later use. Store the file, or request a new address.
- Load images outside the visible area only when they are needed.
- Set width and height in the page, so that it does not jump.
- When you keep copies, update them when the unit's content changes, and remove deleted images.
