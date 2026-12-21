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
const $row_content = _content$1("c3", "row");
const $Body_content__input_note = /*@__PURE__*/ _closure_get_setup("c2", 7, ($scope) => _text($scope.a, $scope._.d), 0, "c5", 0);
const $Body_content = /*@__PURE__*/ _content$1("c1", "<b> </b>", "D ", $Body_content__input_note);
_content_closures_resume($Body_content);
const $onShow = ($locals) => function() {
	return $locals.i;
};
_resumed.c0 = $onShow;
