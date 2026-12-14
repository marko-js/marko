// template.marko
const $placeholder_content = _content$1("a3", "<em>loading</em>");
const $await_content__count = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.c, $scope._._.h), "a1", ($scope) => $scope._._);
const $count__closure = /*@__PURE__*/ _closure($await_content__count);
const $count = /*@__PURE__*/ _fill_let("a5", 7, ($scope) => {
	_text($scope.b, $scope.h);
	$count__closure($scope);
});
const $setup__script = _script("a4", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
