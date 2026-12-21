// tags/card.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_content = $dynamicTag;

// tags/outer.marko
const $if_content__o = /*@__PURE__*/ _fill("c2", /*@__PURE__*/ _let(2, ($scope) => $input_content($scope.b, $scope.c)));
const $if_content__setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$if_content__o($scope, void 0);
}));

// template.marko
const $outer_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => _text($scope.a, $scope._.e), 0, "a2", 0);
const $outer_content = _content$1("a0", "<em>static <!></em>", "Db%", $outer_content__input_label);
