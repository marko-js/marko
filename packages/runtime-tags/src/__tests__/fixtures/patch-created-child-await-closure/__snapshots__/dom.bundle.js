// tags/page.marko
const $await_content__likes = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => _text($scope.c, $scope._.e));
const $await_content__open = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(6, ($scope) => _text($scope.d, $scope.g ? "open" : "closed")));
const $await_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$await_content__open($scope, !$scope.g);
	$likes($scope._, +$scope._.e + 1);
}));
const $likes = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($await_content__likes)));
