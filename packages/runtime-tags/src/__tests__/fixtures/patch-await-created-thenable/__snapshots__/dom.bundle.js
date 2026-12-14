// tags/field.marko
const $input_label__script = _script_patch("b0 d", ($scope) => console.log("mounted, in the page:", $scope.a.isConnected, $scope.d));

// tags/show-await.marko
const $await_content__input_label__OR__x = /*@__PURE__*/ _or(4, ($scope) => _text($scope.b, $scope.d + " " + $scope._.e), "c1");
const $await_content__$params = /* @__PURE__ */ _const(3, $await_content__input_label__OR__x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__value = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_promise($scope.a, $scope._.i), "a5");
const $value = /*@__PURE__*/ _fill_let("a3", 8, $if_content__value);
const $settle = /*@__PURE__*/ _fill_let("a4", 9);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		const source = new Promise((resolve) => {
			$settle($scope, resolve);
		});
		$value($scope, { then(resolve, reject) {
			source.then(resolve, reject);
		} });
	});
	_on($scope.b, "click", function() {
		$scope.j(42);
	});
});
