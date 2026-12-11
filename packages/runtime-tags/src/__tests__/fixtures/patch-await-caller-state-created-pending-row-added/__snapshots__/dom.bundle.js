// tags/show-await.marko
const $for_content__m = /*@__PURE__*/ _fill_let("b2", 5, ($scope) => _text($scope.b, $scope.f));
const $for_content__x__OR__item = /*@__PURE__*/ _or(4, ($scope) => $for_content__m($scope, $scope._.c + $scope.d), "b1");
const $for_content__x = /*@__PURE__*/ _for_closure(0, $for_content__x__OR__item, "b5", 6);
const $for_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$for_content__m($scope, $scope.f + "!");
}));
const $await_content__$params = /* @__PURE__ */ _const(2, $for_content__x);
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
