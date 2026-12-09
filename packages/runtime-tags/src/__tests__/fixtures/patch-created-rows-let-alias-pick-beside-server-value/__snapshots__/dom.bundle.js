// template.marko
const $if_content__out = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.m), "a4");
const $for_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$for_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $for_content__out = /*@__PURE__*/ _const(12, $if_content__out);
const $for_content__m__OR__a = /*@__PURE__*/ _or(11, ($scope) => $for_content__out($scope, $scope.j + $scope.k), "a3");
const $for_content__m = /*@__PURE__*/ _const(9, $for_content__m__OR__a);
const $for_content__k__OR__v = ($scope) => $for_content__m($scope, $scope.i ? $scope.h : "x");
const $for_content__obj = _let(6, ($scope) => {
	$for_content__k($scope, $scope.g.k);
	$for_content__v($scope, $scope.g.v);
	$for_content__k__OR__v($scope);
});
const $for_content__k = /*@__PURE__*/ _const(7);
const $for_content__v = /*@__PURE__*/ _const(8);
