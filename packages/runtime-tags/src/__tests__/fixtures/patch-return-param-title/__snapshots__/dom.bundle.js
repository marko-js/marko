// tags/tabs.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__tab_content = /*@__PURE__*/ _register("c3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $for_content__if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__tab_content);
const $for_content__input_sel = /*@__PURE__*/ _register("c1", /*@__PURE__*/ _for_closure(0, ($scope) => $for_content__if($scope, $scope._.e % 2 === $scope.M ? 0 : 1), 5));
const $for_content__setup = $for_content__input_sel;
const $for_content__$params = ($scope, tab) => {
	_text($scope.a, tab?.title);
	$for_content__tab_content($scope, tab?.content);
};
const $for_content__tab_content = /*@__PURE__*/ _const(5, $if_content__tab_content);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<small> </small><!><!>", "D l%", $for_content__setup, $for_content__$params);
const $input_tab = ($scope, input_tab) => $for($scope, [input_tab]);

// template.marko
const $tab_content = _content$1("a1", "x");
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag(2);
const $input_a__OR__v = /*@__PURE__*/ _or_setup("a3", 11, ($scope) => $input_tab($scope.d, attrTag({
	title: $scope.k ?? $scope.h,
	content: $tab_content($scope)
})), 1, 1);
const $v = _var_resume("a0", /*@__PURE__*/ _fill("a0", /*@__PURE__*/ _const(10, ($scope) => {
	$dynamicTag2($scope, $scope.k);
	$input_a__OR__v($scope);
})));
