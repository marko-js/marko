// template.marko
const $placeholder_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => _text($scope.a, $scope._.f), 0, "a4", 0);
const $placeholder_content = _content$1("a1", "<em> </em>", "D ", $placeholder_content__input_label);
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
