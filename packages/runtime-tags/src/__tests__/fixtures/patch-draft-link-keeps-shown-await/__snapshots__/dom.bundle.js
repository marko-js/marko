// template.marko
const $placeholder_content = _content$1("a1", "<i>skeleton</i>");
const $page = /*@__PURE__*/ _fill_draft("a3", 9, ($scope) => {
	_attr($scope.a, "href", `?page=${$scope.j + 1}`);
	_text($scope.b, $scope.j);
});
const $status = /*@__PURE__*/ _fill_draft("a4", 11, ($scope) => _text($scope.c, $scope.l));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$page($scope, $scope.j + 1);
	$status($scope, "loading");
}));
