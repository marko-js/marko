// template.marko
const $n = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));

// item.marko
const $catch_content2__input_n = /*@__PURE__*/ _closure_get_setup("a4", 4, ($scope) => _text($scope.a, $scope._._.d), ($scope) => $scope._._, "a6", 2);
const $catch_content2 = _content$1("a3", "No reviews for item <!>", "b%", $catch_content2__input_n);
const $catch_content__input_n = /*@__PURE__*/ _closure_get_setup("a1", 4, ($scope) => _text($scope.a, $scope._.d), 0, "a6", 0);
const $catch_content = _content$1("a0", "Item <!> is unavailable", "b%", $catch_content__input_n);
