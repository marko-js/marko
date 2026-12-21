// template.marko
const $placeholder_content = _content$1("a4", "<em>loading</em>");
const $await_content__count = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => _text($scope.c, $scope._._.h), ($scope) => $scope._._);
const $count__closure = /*@__PURE__*/ _closure($await_content__count);
const $count = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$count__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
