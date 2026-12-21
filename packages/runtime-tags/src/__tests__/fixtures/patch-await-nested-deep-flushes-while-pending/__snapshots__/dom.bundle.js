// template.marko
const $placeholder_content3 = _content$1("a9", "<em>inner loading</em>");
const $placeholder_content2 = _content$1("a8", "<em>middle loading</em>");
const $placeholder_content = _content$1("a7", "<em>outer loading</em>");
const $count = /*@__PURE__*/ _fill("a10", /*@__PURE__*/ _let(9, ($scope) => _text($scope.b, $scope.j)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.j + 1);
}));
