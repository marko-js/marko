// template.marko
const $for_content__item_attrs__script = _script("a1", ($scope) => _attrs_script($scope, "a"));
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
