// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $for_content__format__OR__unit = /*@__PURE__*/ _or(3, ($scope) => _text($scope.a, $scope._._.f($scope.c)));
const $Units_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<b> </b>", "D ", /* @__PURE__ */ _closure_get(10, $for_content__format__OR__unit, ($scope) => $scope._._), /* @__PURE__ */ _const(2, $for_content__format__OR__unit));
const $Units_content = /*@__PURE__*/ _content$1("a1", "<!><!><!>", "b%", /* @__PURE__ */ _closure_get(9, ($scope) => $Units_content__for($scope, [$scope._.e])));
_content_closures_resume($Units_content);
function $format(unit) {
	return unit.toUpperCase();
}
_resumed.a0 = $format;
