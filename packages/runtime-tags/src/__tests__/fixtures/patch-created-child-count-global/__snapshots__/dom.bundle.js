// tags/total.marko
const $input_count__$global_prefix = /*@__PURE__*/ _fill_global("b0", ($scope) => _text($scope.a, $scope.$.prefix + $scope.d), 4, "prefix");
const $input_count = /*@__PURE__*/ _const(3, $input_count__$global_prefix);

// template.marko
const $if_content__count = /*@__PURE__*/ _fill_let("a1", 2, ($scope) => $input_count($scope.b, $scope.c));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__count($scope, +$scope.c + 1);
}));
