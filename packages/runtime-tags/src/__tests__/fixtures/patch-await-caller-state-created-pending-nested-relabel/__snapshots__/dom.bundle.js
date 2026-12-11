// tags/show-await.marko
const $await_content2__m = /*@__PURE__*/ _fill_let("b3", 6, ($scope) => _text($scope.b, $scope.g));
const $await_content2__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$await_content2__m($scope, $scope.g + "!");
}));
const $await_content2__x = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.d, $scope._.d), "b2");
const $await_content2__$params = ($scope, y) => _text($scope.c, y);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $await_content__q = _fill_let("b5", 4, ($scope) => $await_content__await_promise($scope, $scope.e));
const $await_content__x__closure = /*@__PURE__*/ _closure($await_content2__x);
const $await_content__$params = /* @__PURE__ */ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$await_content__x__closure($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_promise($scope.a, $scope._.i), "a5");
const $p = /*@__PURE__*/ _fill_let("a3", 8, $if_content__p);
const $resolve = /*@__PURE__*/ _fill_let("a4", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
