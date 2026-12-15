// template.marko
const $catch_content = _content$1("a2", "<p>oops</p>");
const $placeholder_content = _content$1("a4", "<em>loading</em>");
const $count = /*@__PURE__*/ _fill_let("a6", 7, ($scope) => _text($scope.b, $scope.h));
const $setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
