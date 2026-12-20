# Contributing

Contributions are very welcome! You can contribute by adding awesome Cangjie resources to this list by opening issues or pull requests!

Just update the `projects.yaml` file to add new projects or modify existing ones. Make sure to follow the existing structure and provide accurate information.

If the project is published to the Cangjie central package registry (`pkg.cangjie-lang.cn`), you can also add the optional `package` field (e.g., `package: termcolor` or scoped `package: soulsoft::nacos`) so its project detail page displays live registry metadata and README badges via `badge.awesomecangjie.com`.

For a project with multiple registry packages, list their exact names under the same `package` field. The first package is the default. Each name must be unique and non-empty.

```yaml
package:
  - soulsoft_web_hosting
  - soulsoft_web_mvc
```

All listed packages are searchable. Selecting a package updates the registry links, metadata and badges. You can share a selection using a URL such as `/project/spire?pkg=soulsoft_web_mvc`.
