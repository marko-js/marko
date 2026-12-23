// template.marko
const $placeholder_content = _content("a7", "loading");
const $wrap_content2__x = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.a, $scope._.d), 0, "a6");
const $await_content__$x = /*@__PURE__*/ _closure_get(4, ($scope) => _text($scope.a, $scope._._._.d), ($scope) => $scope._._._, "a3");
const $await_content__x = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.b, $scope._._.d), ($scope) => $scope._._, "a4");
const $wrap_content__x = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($await_content__x, $wrap_content2__x));
const $wrap_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$wrap_content__x($scope, +$scope.d + 1);
}));
const $x2__closure = /*@__PURE__*/ _closure($await_content__$x);
const $x2 = /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.b, $scope.d);
	$x2__closure($scope);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$x2($scope, +$scope.d + 1);
}));
