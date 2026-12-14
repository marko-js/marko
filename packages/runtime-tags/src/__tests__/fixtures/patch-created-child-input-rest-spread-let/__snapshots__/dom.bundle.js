// tags/my-tag.marko
const $startContent_content = _content$1("b0", "default");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_as__OR__input_class__OR__htmlInput__OR__content = /*@__PURE__*/ _or(9, ($scope) => $dynamicTag($scope, $scope.d || "div", ($_) => ({
	...$scope.g,
	class: ["foo", $scope.e],
	content: $scope.i
})), "b2", 3);
const $content = /*@__PURE__*/ _fill_let("b3", 8, $input_as__OR__input_class__OR__htmlInput__OR__content);
const $htmlInput = /*@__PURE__*/ _const(6, $input_as__OR__input_class__OR__htmlInput__OR__content);
const $inputContent__script = _script_patch("b1 f", ($scope) => $content($scope, $scope.f));

// template.marko
const $mytag_content = _content$1("a0", "Div");
const $if_content__input_title__OR__id = /*@__PURE__*/ _or(1, ($scope) => $htmlInput($scope.a, {
	id: $scope._.h,
	title: $scope._.g
}), "a2");
const $if_content__id = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_title__OR__id, "a7");
const $id = /*@__PURE__*/ _fill_let("a6", 7, $if_content__id);
const $setup__script = _script("a4", ($scope) => _on($scope.b, "click", function() {
	$id($scope, $scope.h + "!");
}));
