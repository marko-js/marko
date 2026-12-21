// template.marko
const $catch_content = _content$1("a4", "<p>oops</p>");
const $placeholder_content = _content$1("a3", "<em>loading</em>");
const $count = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
