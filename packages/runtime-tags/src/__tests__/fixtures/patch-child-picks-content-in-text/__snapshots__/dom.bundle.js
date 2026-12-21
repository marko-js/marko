// template.marko
const $b_content__s = /*@__PURE__*/ _closure_get_setup("a4", 9, ($scope) => _text($scope.a, $scope._.h));
const $b_content = _content$1("a3", "B<!>", "b%", $b_content__s);
const $a_content__input_x = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _text($scope.a, $scope._.f), 0, "a6", 0);
const $a_content = _content$1("a1", "A<!>", "b%", $a_content__input_x);
const $s = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(7, /* @__PURE__ */ _closure($b_content__s)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$s($scope, +$scope.h + 1);
}));
