// tags/show-await.marko
const $await_content2__$params = ($scope, y) => _text($scope.a, y);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get(5, ($scope) => $await_content__await_promise($scope, $scope._.e), "b0");
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_value = $await_promise;
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner = /*@__PURE__*/ _const(4, $input_inner__closure);

// template.marko
const $placeholder_content = _content$1("a6", "<em>loading</em>");
const $if_content__v = /*@__PURE__*/ _closure_get(13, ($scope) => $input_value($scope.a, $scope._._.i), "a0", ($scope) => $scope._._);
const $if_content__inner = /*@__PURE__*/ _closure_get(14, ($scope) => $input_inner($scope.a, $scope._._.j), "a1", ($scope) => $scope._._);
const $v = _fill_let("a8", 8, /* @__PURE__ */ _closure($if_content__v));
const $inner = /*@__PURE__*/ _fill_let("a9", 9, /* @__PURE__ */ _closure($if_content__inner));
const $resolve = /*@__PURE__*/ _fill_let("a10", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a7", ($scope) => {
	_on($scope.a, "click", function() {
		$inner($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
