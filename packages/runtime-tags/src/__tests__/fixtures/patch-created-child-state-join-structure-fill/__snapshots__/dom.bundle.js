// tags/child/index.marko
const $input_x__OR__n__script = _script_patch(_filled_id("b1 f"), ($scope) => console.log(`effect ${$scope.f}:${$scope.g}`));
const $input_x__OR__n = /*@__PURE__*/ _or_setup("b3", 7, $input_x__OR__n__script);
const $n = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(6, $input_x__OR__n));
const $setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
