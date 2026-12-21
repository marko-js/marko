// tags/keep.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__shown_body = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.g));
const $if_content__setup = $if_content__shown_body;
const $for_content__setup = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$shown($scope._, $scope._.f ? null : { body: $scope.e() });
}));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__setup);
const $shown = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => {
	$shown_body($scope, $scope.f?.body);
	$if($scope, $scope.f ? 0 : 1);
}));
const $shown_body = /*@__PURE__*/ _const(6, $if_content__shown_body);

// tags/menu.marko
const $row_content = _content$1("c1", "row");
const $onShow = ($locals) => function() {
	return $locals.g.content;
};
_resumed.c0 = $onShow;

// template.marko
const $item_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => _text($scope.a, $scope._.e), 0, "a2", 0);
const $item_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $item_content__input_note);
_content_closures_resume($item_content);
