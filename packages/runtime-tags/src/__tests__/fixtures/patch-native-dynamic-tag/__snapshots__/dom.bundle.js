// template.marko
const $inputonsectionarticle_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _text($scope.a, $scope._.f), 0, "a6", 0);
const $inputonsectionarticle_content__setup = ($scope) => {
	$inputonsectionarticle_content__input_label($scope);
	$inputonsectionarticle_content__count($scope);
};
const $inputonsectionarticle_content__count = /*@__PURE__*/ _closure_get_setup("a3", 9, ($scope) => _text($scope.b, $scope._.g));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, /* @__PURE__ */ _content("a1", "<!> <!>", "%c%", $inputonsectionarticle_content__setup));
const $input_on__OR__input_label__OR__count = /*@__PURE__*/ _or_setup("a5", 7, ($scope) => $dynamicTag($scope, $scope.e ? "section" : "article", ($_) => ({
	class: $scope.f,
	"data-count": $scope.g
})), 2);
const $count__closure = /*@__PURE__*/ _closure($inputonsectionarticle_content__count);
const $count = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(6, ($scope) => {
	$input_on__OR__input_label__OR__count($scope);
	$count__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
