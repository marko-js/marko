// tags/seed.marko
const $t$1 = _let(9, ($scope) => _text($scope.d, $scope.j));
const $input_p__OR__s = /*@__PURE__*/ _or_setup("c2", 8, ($scope) => $t$1($scope, $scope.g + $scope.h));
const $s$1 = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$input_p__OR__s($scope);
}));
const $setup__script$2 = _script("c0", ($scope) => {
	_on($scope.a, "click", function() {
		$s$1($scope, +$scope.h + 1);
	});
	_on($scope.c, "click", function() {
		$s$1($scope, $scope.h + $scope.g);
	});
});
const $input_p = /*@__PURE__*/ _const(6, $input_p__OR__s);

// tags/pair.marko
const $t = _let(8, ($scope) => _text($scope.b, $scope.i));
const $input_a__OR__input_b__OR__s = /*@__PURE__*/ _or_setup("b2", 7, ($scope) => $t($scope, $scope.e + $scope.f + $scope.g), 2);
const $s = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(6, $input_a__OR__input_b__OR__s));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$s($scope, +$scope.g + 1);
	$t($scope, $scope.i + 10);
}));
const $input_a = /*@__PURE__*/ _const(4, $input_a__OR__input_b__OR__s);

// template.marko
const $for_content__input_x__OR__m = /*@__PURE__*/ _or_setup("a5", 5, ($scope) => $input_p($scope.c, $scope._.g + $scope._.f));
const $for_content__m = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _for_closure(0, ($scope) => {
	$input_p($scope.a, $scope._.g);
	$input_a($scope.e, $scope._.g);
	$for_content__input_x__OR__m($scope);
}, 8));
const $m = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, $for_content__m));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$m($scope, +$scope.g + 1);
}));
