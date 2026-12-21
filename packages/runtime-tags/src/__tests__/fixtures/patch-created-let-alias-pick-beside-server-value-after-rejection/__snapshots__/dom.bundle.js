// template.marko
const $if_content3__out = /*@__PURE__*/ _register("a10", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.i)));
const $if_content2__out = /*@__PURE__*/ _const(8, $if_content3__out);
const $if_content2__m__OR__a = /*@__PURE__*/ _or_setup("a8", 7, ($scope) => $if_content2__out($scope, $scope.f + $scope.g));
const $if_content2__setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$if_content2__obj($scope, {
		k: "K",
		v: false
	});
}));
const $if_content2__m = /*@__PURE__*/ _const(5, $if_content2__m__OR__a);
const $if_content2__k__OR__v = ($scope) => $if_content2__m($scope, $scope.e ? $scope.d : "x");
const $if_content2__obj = _let(2, ($scope) => {
	$if_content2__k($scope, $scope.c.k);
	$if_content2__v($scope, $scope.c.v);
	$if_content2__k__OR__v($scope);
});
const $if_content2__k = /*@__PURE__*/ _const(3);
const $if_content2__v = /*@__PURE__*/ _const(4);
