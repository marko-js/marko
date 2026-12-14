// template.marko
const $countbi_content__input_label = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._._.f), "a1", ($scope) => $scope._._, "a4", 0);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0, /* @__PURE__ */ _content$1("a0", " ", " ", $countbi_content__input_label));
const $if_content__count = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.g ? "b" : "i"), "a6");
const $count = /*@__PURE__*/ _fill_let("a5", 6, $if_content__count);
const $setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
