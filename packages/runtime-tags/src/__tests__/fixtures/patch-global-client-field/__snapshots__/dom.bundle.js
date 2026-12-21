// tags/user-label.marko
const $input_show__$global_user = /*@__PURE__*/ _fill_global("b1", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope.a, $scope.e ? $scope.$.user : "hidden")), "user");
const $input_show = /*@__PURE__*/ _const(4, $input_show__$global_user);
const $setup__script$1 = _script("b0", ($scope) => _on($scope.b, "click", function() {
	console.log($scope.e);
}));

// template.marko
const $show = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_show($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.g);
}));
