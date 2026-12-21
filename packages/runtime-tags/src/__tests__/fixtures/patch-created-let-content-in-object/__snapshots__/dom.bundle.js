// tags/card.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_content = $dynamicTag;

// tags/outer.marko
const $o = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(5, ($scope) => $o_content($scope, $scope.f?.content)));
const $o_content = /*@__PURE__*/ _const(6, ($scope) => $input_content($scope.b, $scope.g));
const $setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$o($scope, { content: void 0 });
}));

// template.marko
const $outer_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "a3", 0);
const $outer_content = _content$1("a0", "<em>static <!></em>", "Db%", $outer_content__input_label);
