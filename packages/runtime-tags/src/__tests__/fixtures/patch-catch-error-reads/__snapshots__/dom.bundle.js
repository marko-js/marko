// template.marko
const $catch_content2__$params = ($scope, $temp) => _text($scope.a, $temp.cause?.code);
const $catch_content2 = _content$1("a4", "<i> </i>", "D ", 0, $catch_content2__$params);
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a3", "<b> </b>", "D ", 0, $catch_content__$params);
const $count = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(8, ($scope) => _text($scope.d, $scope.i)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.i + 1);
}));
