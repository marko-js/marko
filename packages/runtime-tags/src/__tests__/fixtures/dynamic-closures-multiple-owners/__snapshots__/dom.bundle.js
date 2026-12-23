// template.marko
const $wrap_content3__x = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, $scope._.e), 0, "a8");
const $wrap_content2__$x = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "a5");
const $wrap_content2__x = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.b, $scope._.e), 0, "a6");
const $wrap_content__$x = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.b, $scope._.e), 0, "a3");
const $wrap_content__x = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($wrap_content2__x, $wrap_content3__x));
const $wrap_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$wrap_content__x($scope, +$scope.e + 1);
}));
const $x2__closure = /*@__PURE__*/ _closure($wrap_content__$x, $wrap_content2__$x);
const $x2 = /*@__PURE__*/ _let(4, ($scope) => {
	$z($scope, $scope.e);
	$x2__closure($scope);
});
const $z = ($scope) => {
	_text($scope.b, $scope.e);
	_text($scope.c, $scope.e);
};
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$x2($scope, +$scope.e + 1);
}));
