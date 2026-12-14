// template.marko
const $catch_content = _content$1("a3", "<em>inner failed</em>");
const $placeholder_content2 = _content$1("a2", "<em>inner loading</em>");
const $placeholder_content = _content$1("a7", "<em>outer loading</em>");
const $count = /*@__PURE__*/ _fill_let("a9", 8, ($scope) => _text($scope.b, $scope.i));
const $setup__script = _script("a8", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.i + 1);
}));
