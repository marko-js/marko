// template.marko
const $inputonpdiv_content__input_label = /*@__PURE__*/ _closure_get_setup("b4", 6, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "b7", 0);
const $Card_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0, /* @__PURE__ */ _content$1("b3", " ", " ", $inputonpdiv_content__input_label));
const $Card_content__input_on__OR__n = /*@__PURE__*/ _or_setup("b6", 4, ($scope) => $Card_content__dynamicTag($scope, $scope._.d ? "p" : "div", ($_) => ({ "data-n": $scope.d })));
const $Card_content__n = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.c, $scope.d);
	$Card_content__input_on__OR__n($scope);
}));
const $Card_content__setup__script = _script("b1", ($scope) => _on($scope.b, "click", function() {
	$Card_content__n($scope, +$scope.d + 1);
}));
