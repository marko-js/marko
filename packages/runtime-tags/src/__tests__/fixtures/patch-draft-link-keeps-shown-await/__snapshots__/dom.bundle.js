// template.marko
const $placeholder_content = _content$1("a1", "<i>skeleton</i>");
const $page = /*@__PURE__*/ _fill_draft("a3", 7, ($scope) => {
	_attr($scope.a, "href", `?page=${$scope.h + 1}`);
	_text($scope.b, $scope.h);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$page($scope, $scope.h + 1);
}));
