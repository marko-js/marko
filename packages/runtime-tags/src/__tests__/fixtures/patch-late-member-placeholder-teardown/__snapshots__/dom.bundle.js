// template.marko
const $placeholder_content__input_label = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.f), "a0", 0, "a3", 0);
const $placeholder_content = _content$1("a1", "<em> </em>", "D ", $placeholder_content__input_label);
const $count = /*@__PURE__*/ _fill_let("a4", 6, ($scope) => _text($scope.b, $scope.g));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
