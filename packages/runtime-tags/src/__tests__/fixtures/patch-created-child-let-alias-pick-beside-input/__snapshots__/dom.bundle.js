// tags/alias-box.marko
const $if_content__out = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.m)));
const $setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$obj($scope, {
		k: "K",
		v: false
	});
}));
const $out = /*@__PURE__*/ _const(12, $if_content__out);
const $input_a__OR__m = /*@__PURE__*/ _or_setup("b1", 11, ($scope) => $out($scope, $scope.k + $scope.f));
const $m = /*@__PURE__*/ _const(10, $input_a__OR__m);
const $k__OR__v = ($scope) => $m($scope, $scope.j ? $scope.i : "x");
const $obj = _let(7, ($scope) => {
	$k($scope, $scope.h.k);
	$v($scope, $scope.h.v);
	$k__OR__v($scope);
});
const $k = /*@__PURE__*/ _const(8);
const $v = /*@__PURE__*/ _const(9);
