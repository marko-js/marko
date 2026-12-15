// template.marko
const $catch_content__$params = ($scope, e) => _text($scope.a, e?.message);
const $catch_content = _content$1("a1", "<p> </p>", "D ", 0, $catch_content__$params);
const $count = /*@__PURE__*/ _fill_let("a4", 6, ($scope) => _text($scope.b, $scope.g));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
