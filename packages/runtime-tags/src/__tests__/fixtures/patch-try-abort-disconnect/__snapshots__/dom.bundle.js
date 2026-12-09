// template.marko
const $catch_content = _content$1("a2", "caught-a");
const $placeholder_content = _content$1("a1", "<em>wait</em>");
const $n = /*@__PURE__*/ _fill_let("a4", 6, ($scope) => _text($scope.b, $scope.g));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
