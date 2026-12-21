// template.marko
const $catch_content = _content$1("a3", "caught-a");
const $placeholder_content = _content$1("a2", "<em>wait</em>");
const $n = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
