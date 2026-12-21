// tags/result.marko
function load(id) {
	const error = new Error(id);
	return typeof document === "undefined" ? new Promise((_, reject) => setImmediate(() => setImmediate(() => reject(error)))) : Promise.reject(error);
}
const $await_content__$params = ($scope, value) => _text($scope.a, value);
const $catch_content__$params = ($scope, error) => _text($scope.a, error?.message);
const $catch_content = _content$1("b2", "caught <!>", "b%", 0, $catch_content__$params);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__id = /*@__PURE__*/ _closure_get_setup("b1", 3, ($scope) => $try_content__await_promise($scope, load($scope._.c)));
const $id = /*@__PURE__*/ _fill("b3", /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__id)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$id($scope, "next");
}));
