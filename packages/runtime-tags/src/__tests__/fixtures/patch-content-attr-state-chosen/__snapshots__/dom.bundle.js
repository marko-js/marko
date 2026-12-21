// template.marko
const $two_content__input_b = /*@__PURE__*/ _closure_get_setup("a4", 9, ($scope) => _text($scope.a, $scope._.e), 0, "a7", 1);
const $two_content = _content("a3", "<strong>two <!></strong>", "Db%", $two_content__input_b);
const $one_content__input_b = /*@__PURE__*/ _closure_get_setup("a2", 9, ($scope) => _text($scope.a, $scope._.e), 0, "a7", 0);
const $one_content = _content("a1", "<em>one <!></em>", "Db%", $one_content__input_b);
const $mode__OR__one__OR__two = /*@__PURE__*/ _or_setup("a6", 8, ($scope) => _attr_content($scope, "b", $scope.f ? $scope.g : $scope.h), 2);
const $mode = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(5, $mode__OR__one__OR__two));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$mode($scope, !$scope.f);
}));
