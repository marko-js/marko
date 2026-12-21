// tags/field.marko
const $input_label__script = _script_patch(_filled_id("b0 d"), ($scope) => console.log("mounted, in the page:", $scope.a.isConnected, $scope.d));

// tags/show-await.marko
const $await_content__input_label__OR__x = /*@__PURE__*/ _or_setup("c2", 4, ($scope) => _text($scope.b, $scope.d + " " + $scope._.e));
const $await_content__$params = /* @__PURE__ */ _const(3, $await_content__input_label__OR__x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__value = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_promise($scope.a, $scope._.i)));
const $value = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, $if_content__value));
const $settle = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(9));
const $setup__script = _script("a0", ($scope) => {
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
