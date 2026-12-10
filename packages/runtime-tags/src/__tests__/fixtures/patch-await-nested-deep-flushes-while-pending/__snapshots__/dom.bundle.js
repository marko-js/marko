// template.marko
const $placeholder_content3 = _content$1("a2", "<em>inner loading</em>");
const $placeholder_content2 = _content$1("a5", "<em>middle loading</em>");
const $placeholder_content = _content$1("a8", "<em>outer loading</em>");
const $count = /*@__PURE__*/ _fill_let("a10", 9, ($scope) => _text($scope.b, $scope.j));
const $setup__script = _script("a9", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.j + 1);
}));
