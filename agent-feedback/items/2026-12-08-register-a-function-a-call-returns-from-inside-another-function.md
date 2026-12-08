---
type: bug
impact: low
effort: high
site: packages/runtime-tags/src/translator/visitors/function.ts › analyze
---

# Register a function a call returns from inside another function

The function visitor tracks only a function that is its own root (`fn !== getFnRoot(fn)` returns early), so a function written inside another one is never registered. A call can still hand such a function out: `<const/mk=() => () => get()/><let/f=mk()/>` puts the inner arrow into `f`, and a handler that calls `f` has the server write it unregistered. Registering the outer function does not help, since the client cannot rebuild the value the server's call made. Either register a nested function a call can return (with the scope its outer function closed over), or reject a server-written value that holds one at compile time instead of at render.

Check: a fixture with `<const/get=() => "v:" + input.title/><const/mk=() => () => get()/><let/f=mk()/>` and `<button onClick() { document.getElementById("out").textContent = f() }>` fails debug ssr with `Unable to serialize "f"` and optimize ssr at the click with `TypeError: $scope.g is not a function`.
