// tags/child.marko
const $input_b__OR__fmt__script = _script_patch(_filled_id("b1 e f"), ($scope) => _lifecycle($scope, { onUpdate: function() {
	console.log("update", $scope.f() + $scope.e);
} }));
const $input_b__OR__fmt = /*@__PURE__*/ _or_setup("b2", 6, ($scope) => {
	_text($scope.a, $scope.f() + $scope.e);
	$input_b__OR__fmt__script($scope);
});
const $input_b = /*@__PURE__*/ _const(4, $input_b__OR__fmt);
const $fmt = ($scope) => () => $scope.d + "!";
_resumed[_filled_id("b0 d")] = $fmt;

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => $input_b($scope.a, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$n($scope, +$scope.h + 1);
}));
