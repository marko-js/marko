// tags/show-await.marko
const $await_content2__n = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.c, $scope._.f), "b1");
const $await_content2__setup__script = _script("b0", ($scope) => {
	_on($scope.a, "click", function() {
		$await_content__n($scope._, +$scope._.f + 1);
	});
	$scope._.b.textContent += "mounted";
});
const $await_content2__$params = ($scope, y) => _text($scope.b, y);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(2, $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get(5, ($scope) => $await_content__await_promise($scope, $scope._.e), "b2");
const $await_content__n = /*@__PURE__*/ _fill_let("b3", 5, /* @__PURE__ */ _closure($await_content2__n));
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner = /*@__PURE__*/ _const(4, $input_inner__closure);

// template.marko
const $placeholder_content = _content$1("a5", "<em>loading</em>");
const $if_content__inner = /*@__PURE__*/ _closure_get(12, ($scope) => $input_inner($scope.a, $scope._._.i), "a1", ($scope) => $scope._._);
const $inner = /*@__PURE__*/ _fill_let("a8", 8, /* @__PURE__ */ _closure($if_content__inner));
const $resolve = /*@__PURE__*/ _fill_let("a9", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $setup__script = _script("a6", ($scope) => {
	_on($scope.a, "click", function() {
		$inner($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
