// tags/my-tag.marko
const $startContent_content = _content$1("b0", "default");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_as__OR__input_class__OR__htmlInput__OR__content = /*@__PURE__*/ _or(9, ($scope) => $dynamicTag($scope, $scope.d || "div", ($_) => ({
	...$scope.g,
	class: ["foo", $scope.e],
	content: $scope.i
})), "b2", 3);
const $content = /*@__PURE__*/ _fill_let("b3", 8, $input_as__OR__input_class__OR__htmlInput__OR__content);
const $inputContent__script = _script_patch("b1 f", ($scope) => $content($scope, $scope.f));

// template.marko
const $mytag_content = _content$1("a0", "Div");
