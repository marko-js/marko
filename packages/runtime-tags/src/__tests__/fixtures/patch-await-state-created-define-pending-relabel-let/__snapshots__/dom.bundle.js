// template.marko
const $await_content__q = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => _text($scope.b, $scope.f));
const $await_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$await_content__q($scope, $scope.f + "!");
}));
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $Body_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $Body_content__p = /*@__PURE__*/ _closure_get(11, ($scope) => $Body_content__await_promise($scope, $scope._.i), "a4");
const $p = /*@__PURE__*/ _fill_let("a9", 8, /* @__PURE__ */ _closure($Body_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a10", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $setup__script = _script("a8", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
