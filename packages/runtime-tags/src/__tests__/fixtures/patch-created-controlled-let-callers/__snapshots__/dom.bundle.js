// tags/counter.marko
const $field = /*@__PURE__*/ _let_change(6);
const $quantity$1 = _let(5, ($scope) => {
	_text($scope.b, $scope.f);
	$field($scope, $scope.f, $valueChange($scope));
});
const $input_initial = $quantity$1;
const $setup__script$1 = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$field($scope, 2);
}));
const $valueChange = ($scope) => (_new_quantity) => $quantity$1($scope, _new_quantity);
_resumed.b0 = $valueChange;

// template.marko
const $if_content__quantity = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_initial($scope.b, $scope._.g)));
const $quantity = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, $if_content__quantity));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$quantity($scope, 0);
}));
