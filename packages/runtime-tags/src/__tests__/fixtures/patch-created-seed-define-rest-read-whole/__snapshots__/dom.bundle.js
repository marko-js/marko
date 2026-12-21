// tags/child.marko
const $if_content__g = /*@__PURE__*/ _const(3);
const $if_content__rest__OR__n = /*@__PURE__*/ _or_setup("b9", 2, ($scope) => $if_content__g($scope, $g($scope)));
const $if_content__setup__script = _script("b4", ($scope) => _on($scope.a, "click", function() {
	$A_content__n($scope._, +$scope._.f + 1);
	console.log($scope.d(), $scope._.d());
}));
const $if_content__n = /*@__PURE__*/ _register("b8", /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	_text($scope.b, $scope._.f);
	$if_content__rest__OR__n($scope);
}));
const $A_content__n = /*@__PURE__*/ _fill("b6", /*@__PURE__*/ _let(5, $if_content__n));
const $A_content__tag_input_calc = /*@__PURE__*/ _const(3);
const $s = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(6, ($scope) => {
	$A_content__tag_input_calc($scope.a, $calc($scope));
	_text($scope.c, $scope.g);
}));
const $setup__script = _script("b2", ($scope) => _on($scope.b, "click", function() {
	$s($scope, +$scope.g + 1);
}));
const $g = ($scope) => () => $scope._.f + JSON.stringify($scope._.e);
const $calc = ($scope) => function() {
	return $scope.g;
};
_resumed.b0 = $g;
_resumed.b1 = $calc;
