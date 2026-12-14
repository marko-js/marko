// template.marko
const $catch_content__input_title = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.a, $scope._.f), "a0", 0, "a4", 0);
const $catch_content__setup = $catch_content__input_title;
const $catch_content__$params = ($scope, err) => _text($scope.b, err?.message);
const $catch_content = _content$1("a2", "<p><!> <!></p>", "D%c%", $catch_content__setup, $catch_content__$params);
const $n = /*@__PURE__*/ _fill_let("a5", 7, ($scope) => _text($scope.c, $scope.h));
const $setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.h + 1);
}));
