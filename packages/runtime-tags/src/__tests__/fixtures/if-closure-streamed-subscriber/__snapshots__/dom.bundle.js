// tags/panel.marko
const $placeholder_content = _content("b2", "loading");
const $await_content__input_value = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.b, $scope._._._.f), ($scope) => $scope._._._, "b0");
const $input_value__closure = /*@__PURE__*/ _closure($await_content__input_value);
const $input_value = /*@__PURE__*/ _const(5, $input_value__closure);

// template.marko
const $value = /*@__PURE__*/ _let(6, ($scope) => $input_value($scope.b, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$value($scope, +$scope.g + 1);
}));
