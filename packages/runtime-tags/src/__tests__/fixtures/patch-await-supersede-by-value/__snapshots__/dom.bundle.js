// tags/show-await.marko
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__value = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $input_promise($scope.a, $scope._.i), "a4");
const $value = /*@__PURE__*/ _fill_let("a2", 8, $if_content__value);
const $settle = /*@__PURE__*/ _fill_let("a3", 9);
const $setup__script = _script("a1", ($scope) => {
	_on($scope.a, "click", function() {
		$value($scope, new Promise((resolve) => {
			$settle($scope, resolve);
		}));
	});
	_on($scope.b, "click", function() {
		$value($scope, 111);
	});
	_on($scope.c, "click", function() {
		$scope.j(42);
	});
});
