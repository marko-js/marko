// tags/result.marko
function load(id) {
	const error = new Error(id);
	return typeof document === "undefined" ? new Promise((_, reject) => setImmediate(() => setImmediate(() => reject(error)))) : Promise.reject(error);
}
const $await_content__$params = ($scope, value) => _text($scope.a, value);
const $catch_content__$params = ($scope, error) => _text($scope.a, error?.message);
const $catch_content = _content$1("b1", "caught <!>", "b%", 0, $catch_content__$params);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__id = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__await_promise($scope, load($scope._.c)), "b0");
const $id = /*@__PURE__*/ _fill_let("b4", 2, /* @__PURE__ */ _closure($try_content__id));
const $setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$id($scope, "next");
}));
