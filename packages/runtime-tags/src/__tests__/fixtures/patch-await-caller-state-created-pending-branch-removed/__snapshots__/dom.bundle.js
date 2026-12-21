// tags/show-await.marko
const $if_content__input_flag__script = _script_patch(_filled_id("b1 ^^e"), ($scope) => document.querySelector("output").textContent += "mounted " + $scope._._.e);
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_promise($scope.a, $scope._.i)));
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, $if_content__p));
const $resolve = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(9, ($scope) => _attr($scope.b, "disabled", !$scope.j)));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
