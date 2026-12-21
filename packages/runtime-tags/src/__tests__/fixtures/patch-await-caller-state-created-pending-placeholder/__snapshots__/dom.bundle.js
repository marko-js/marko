// tags/show-await.marko
const $if_content__m = /*@__PURE__*/ _fill("b7", /*@__PURE__*/ _let(4, ($scope) => _text($scope.b, $scope.e)));
const $if_content__x = /*@__PURE__*/ _register("b8", /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	_text($scope.c, $scope._.d + "!");
	$if_content__m($scope, $scope._.d);
}));
const $if_content__setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$if_content__m($scope, $scope.e + "!");
}));
const $placeholder_content = _content$1("b2", "wait");
const $await_content__$params = /* @__PURE__ */ _const(3, ($scope) => {
	_text($scope.b, $scope.d);
	$if_content__x($scope);
});
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("b0", 5, ($scope) => $try_content__await_promise($scope, $scope._.d));
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const(3, $input_promise__closure);

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_promise($scope.a, $scope._.j)));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8));
const $resolve = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(10, ($scope) => _attr($scope.b, "disabled", !$scope.k)));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled" + $count($scope, +$scope.i + 1));
	});
});
const $p = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(9, $if_content__p));
