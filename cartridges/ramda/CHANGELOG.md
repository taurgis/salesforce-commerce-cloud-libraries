# Changelog

The cartridge now tracks ramda 0.32.0 (previously 0.26.1). The CJS sources are the published `src/` build, reformatted only where this repo's ESLint rules required it. Behavior of those edits is unchanged (`return undefined` where a function already fell off the end, parentheses around mixed operators, `===` for `Set` and `Map` identity checks).

See the [upgrade guides][1].


[1]: https://github.com/ramda/ramda/issues?q=label%3A%22upgrade+guide%22
