// tags/result.marko
function show(value) {
	if (!value) throw new Error("missing result");
	return value;
}
const $await_content__$params = ($scope, item) => _text($scope.a, show(item));
const $catch_content__$params = ($scope, error) => _text($scope.a, error?.message);
const $catch_content = _content$1("b1", "caught <!>", "b%", 0, $catch_content__$params);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("b0", 4, ($scope) => $try_content__await_promise($scope, $scope._.d));
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const(3, $input_promise__closure);

// template.marko
const $if_content__value = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g)));
const $value = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, $if_content__value));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$value($scope, Promise.resolve(null));
}));
