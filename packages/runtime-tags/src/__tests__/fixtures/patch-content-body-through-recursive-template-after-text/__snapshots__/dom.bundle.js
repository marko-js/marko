// tags/tree.marko
const $tree_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $tree_content__input_content = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => $tree_content__dynamicTag($scope, $scope._._.e), ($scope) => $scope._._, "b4", 0);
const $tree_content = _content$1("b0", "<!><!><!>", "b%", $tree_content__input_content);

// template.marko
const $tree_content__n = /*@__PURE__*/ _closure_get_setup("a2", 3, ($scope) => _text($scope.a, $scope._.c));
const $n = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($tree_content__n)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.c + 1);
}));
