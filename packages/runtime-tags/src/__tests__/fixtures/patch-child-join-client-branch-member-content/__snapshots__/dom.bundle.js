// tags/child.marko
const $frag_content__input_a = /*@__PURE__*/ _closure_get_setup("b1", 11, ($scope) => _text($scope.a, $scope._.f), 0, "b7", 0);
const $frag_content = _content$1("b0", "<em> </em>", "D ", $frag_content__input_a);
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or_setup("b6", 1, ($scope) => _text($scope.a, $scope._.f + $scope._.g));
const $if_content__input_a = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_a__OR__input_b));
const $if_content__setup = ($scope) => {
	$if_content__input_a._($scope);
	$if_content__input_b._($scope);
};
const $if_content__input_b = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_a__OR__input_b));
const $if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input_mode__OR__frag_content = /*@__PURE__*/ _or_setup("b2", 10, ($scope) => _attr_content($scope, "b", $scope.h ? $scope.j : null));
const $input_mode = /*@__PURE__*/ _const(7, $input_mode__OR__frag_content);
const $input_b = /*@__PURE__*/ _const(6, $if_content__input_b);

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(10, ($scope) => $input_b($scope.a, $scope.k)));
const $s = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(11, ($scope) => $input_show($scope.a, $scope.l)));
const $m = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(12, ($scope) => {
	$input_mode($scope.a, $scope.m);
	$input_mode($scope.b, $scope.m);
}));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.c, "click", function() {
		$n($scope, $scope.k + "k");
	});
	_on($scope.d, "click", function() {
		$m($scope, !$scope.m);
	});
	_on($scope.e, "click", function() {
		$s($scope, !$scope.l);
	});
});
