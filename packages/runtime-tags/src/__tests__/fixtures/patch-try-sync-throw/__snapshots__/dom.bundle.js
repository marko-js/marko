// template.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a3", "<b> </b>", "D ", 0, $catch_content__$params);
const $count = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(7, ($scope) => _text($scope.c, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.h + 1);
}));
