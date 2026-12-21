// tags/child.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $child_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => _text($scope.b, $scope._._.e), ($scope) => $scope._._, "a3", 0);
const $child_content__setup = ($scope) => {
	$child_content__input_label($scope);
	_attr_nonce($scope, "a");
};
const $child_content = _content$1("a0", "<script>window.fromContent = (window.fromContent || 0) + 1<\/script><p> </p>", " bD ", $child_content__setup);
