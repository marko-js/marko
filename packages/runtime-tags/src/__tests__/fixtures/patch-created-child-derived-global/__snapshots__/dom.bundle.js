// tags/preview.marko
const $next = /*@__PURE__*/ _const(4, /* @__PURE__ */ _fill_global("b0", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope.a, $scope.$.prefix + $scope.e)), "prefix"));
const $input_page = ($scope, input_page) => $next($scope, input_page + 1);

// template.marko
const $if_content__page = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $input_page($scope.b, $scope.c)));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__page($scope, +$scope.c + 1);
}));
