// template.marko
const $await_content__v = /*@__PURE__*/ _closure_get(15, ($scope) => _text($scope.a, $scope._.c), "a0");
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $if_content__v = /*@__PURE__*/ _const(2, /* @__PURE__ */ _closure($await_content__v));
const $if_content__input_label__OR__n = /*@__PURE__*/ _or(1, ($scope) => $if_content__v($scope, $scope._.i + $scope._.l), "a1");
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__p = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $if_content__await_promise($scope, $scope._.j), "a9");
const $if_content__n = /*@__PURE__*/ _if_closure(3, 0, $if_content__input_label__OR__n, "a10");
const $p = /*@__PURE__*/ _fill_let("a6", 9, $if_content__p);
const $resolve = /*@__PURE__*/ _fill_let("a7", 10, ($scope) => _attr($scope.c, "disabled", !$scope.k));
const $n = /*@__PURE__*/ _fill_let("a8", 11, $if_content__n);
const $setup__script = _script("a4", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$n($scope, +$scope.l + 1);
	});
	_on($scope.c, "click", function() {
		$scope.k("settled");
	});
});
