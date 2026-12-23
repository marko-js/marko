// tags/child.marko
const $Wrap_content2__$params = ($scope, $params3) => _text($scope.a, $params3[0].text);
const $Wrap_content2 = _content("b2", "<p> </p>", "D ", 0, $Wrap_content2__$params);
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $Wrap_content__input_title__OR__content = /*@__PURE__*/ _or(4, ($scope) => $Wrap_content__dynamicTag($scope, $scope.d, ($_) => ({ text: $scope._.d })));
const $Wrap_content__input_title = /*@__PURE__*/ _closure_get(4, $Wrap_content__input_title__OR__content, 0, "b1");
const $input_title__closure = /*@__PURE__*/ _closure($Wrap_content__input_title);
const $input_title = /*@__PURE__*/ _const(3, $input_title__closure);

// template.marko
const $title = /*@__PURE__*/ _let(2, ($scope) => $input_title($scope.b, $scope.c));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$title($scope, $scope.c + "!");
}));
