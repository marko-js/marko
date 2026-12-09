// tags/page-two.marko
const $maybestandalone_content__setup__script = _script("d0", ($scope) => _on($scope.a, "click", function() {
	$count($scope._, +$scope._.g + 1);
}));
const $maybestandalone_content__count = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.b, $scope._.g), "d2");
const $count__closure = /*@__PURE__*/ _closure($maybestandalone_content__count);
const $count = /*@__PURE__*/ _fill_let("d4", 6, ($scope) => {
	_text($scope.b, $scope.g + 1);
	$count__closure($scope);
});
