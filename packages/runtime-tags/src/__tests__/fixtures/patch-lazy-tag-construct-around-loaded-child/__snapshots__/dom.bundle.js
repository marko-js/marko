// inner.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, ($scope) => _text($scope.d, $scope.i)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.i + 1);
}));
const $input_n = ($scope, input_n) => _text($scope.c, input_n);

// outer.marko
let $load_Inner_tag_input_n = /*@__PURE__*/ _load_signal(($_) => import("./v:inner.marko.input_n.mjs"), "_a");
const $n = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$load_Inner_tag_input_n($scope.d, $scope.h);
}));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));
