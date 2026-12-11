// template.marko
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $for_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $for_content__p = /*@__PURE__*/ _for_closure(2, ($scope) => $for_content__await_promise($scope, $scope._.h), "a6", 9);
const $p = /*@__PURE__*/ _fill_let("a4", 7, $for_content__p);
const $resolve = /*@__PURE__*/ _fill_let("a5", 8, ($scope) => _attr($scope.b, "disabled", !$scope.i));
const $setup__script = _script("a3", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.i("settled");
	});
});
