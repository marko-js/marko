// tags/child.marko
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or_setup("b4", 2, ($scope) => _text($scope.a, $scope._.e + $scope._.f));
const $if_content__input_a__script = _script_patch(_filled_id("b0 ^e"), ($scope) => _on($scope.b, "click", $scope._.e ? () => console.log($scope._.e) : void 0));
const $if_content__input_a = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	$if_content__input_a__OR__input_b($scope);
	$if_content__input_a__script($scope);
}));
const $input_a = /*@__PURE__*/ _const(4, $if_content__input_a);

// template.marko
const $a = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, ($scope) => $input_a($scope.c, $scope.i)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$a($scope, $scope.i + "!");
}));
