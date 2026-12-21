// tags/child.marko
const $if_content__input_a__script = _script_patch(_filled_id("b1 ^f"), ($scope) => $scope.a.textContent = "s:" + $scope._.f);
const $if_content__input_a = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(1, 0, $if_content__input_a__script));
const $if = /*@__PURE__*/ _if(1, "<div></div>", " ", $if_content__input_a);
const $open = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(8, ($scope) => $if($scope, $scope.i ? 0 : 1)));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.i);
}));
const $input_a__OR__input_b = /*@__PURE__*/ _or_setup("b3", 7, ($scope) => _text($scope.a, $scope.f + $scope.g));
const $input_b$1 = /*@__PURE__*/ _const(6, $input_a__OR__input_b);

// tags/mid.marko
const $input_b = ($scope, input_b) => $input_b$1($scope.a, input_b);

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $input_b($scope.a, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.c + 1);
}));
