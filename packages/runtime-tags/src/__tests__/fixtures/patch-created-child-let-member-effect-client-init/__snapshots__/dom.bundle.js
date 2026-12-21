// tags/child.marko
const $value = _fill("b1", /*@__PURE__*/ _let(4, ($scope) => $value_b($scope, $scope.e?.b)));
const $value_b__script = _script("b0", ($scope) => $scope.a.textContent += $scope.f);
const $value_b = /*@__PURE__*/ _const(5, $value_b__script);
const $input_data = $value;

// template.marko
const $if_content__count = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_data($scope.a, { b: $scope._.g })));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.b, $scope.g);
	$if_content__count($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
