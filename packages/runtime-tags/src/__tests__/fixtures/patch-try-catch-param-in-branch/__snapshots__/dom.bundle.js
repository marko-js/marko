// template.marko
const $catch_content__input_title = /*@__PURE__*/ _closure_get(9, ($scope) => _text($scope.b, $scope._._.g), "a0", ($scope) => $scope._._, "a7", 0);
const $catch_content__setup = $catch_content__input_title;
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a2", "<em><!> <!></em>", "D%c%", $catch_content__setup, $catch_content__$params);
const $count = /*@__PURE__*/ _fill_let("a9", 8, ($scope) => _text($scope.b, $scope.i));
const $setup__script = _script("a6", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.i + 1);
}));
