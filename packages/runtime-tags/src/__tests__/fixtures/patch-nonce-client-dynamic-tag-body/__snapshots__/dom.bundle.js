// template.marko
const $tag_content__input_label = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.b, $scope._._.e), "a1", ($scope) => $scope._._, "a5", 0);
const $tag_content__setup = ($scope) => {
	$tag_content__input_label($scope);
	_attr_nonce($scope, "a");
};
const $tag_content = _content$1("a0", "<script>window.fromTag = (window.fromTag || 0) + 1<\/script><p> </p>", " bD ", $tag_content__setup);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1, $tag_content);
const $if_content__tag = /*@__PURE__*/ _fill_let("a3", 2, ($scope) => $if_content__dynamicTag($scope, $scope.c));
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$if_content__tag($scope, $scope.c === "div" ? "section" : "div");
}));
