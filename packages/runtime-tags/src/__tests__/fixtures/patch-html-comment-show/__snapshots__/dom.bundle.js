// template.marko
const $input_label__OR__count = /*@__PURE__*/ _or(9, ($scope) => _text($scope.a, `${_to_text($scope.g)} ${_to_text($scope.i)}`), "a1");
const $count = /*@__PURE__*/ _fill_let("a2", 8, $input_label__OR__count);
const $setup__script = _script("a0", ($scope) => _on($scope.d, "click", function() {
	$count($scope, +$scope.i + 1);
}));
