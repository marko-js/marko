// tags/show-await.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b4", " ", " ", 0, $catch_content__$params);
const $if_content__m = /*@__PURE__*/ _fill_let("b2", 2, ($scope) => _text($scope.b, $scope.c));
const $if_content__x = /*@__PURE__*/ _closure_get(6, ($scope) => $if_content__m($scope, $scope._._.c), "b1", ($scope) => $scope._._, "b8", 0);
const $if_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$if_content__m($scope, $scope.c + "!");
}));
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($if_content__x));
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
