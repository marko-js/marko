// template.marko
const $Panel_content__walks = "D l%c";
const $Panel_content__template = "<span> </span><!><!>";
const $if_content2__label = /*@__PURE__*/ _register("a10", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.f)));
const $if_content2__setup = ($scope) => {
	$if_content2__label._($scope);
	$if_content2__n._($scope);
};
const $if_content2__n = /*@__PURE__*/ _register("a11", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.b, $scope._.g)));
const $Panel_content__open = /*@__PURE__*/ _closure_get_setup("a2", 14, ($scope) => _text($scope.a, $scope._.i ? "o" : "c"));
const $Panel_content__n = _fill("a8", /*@__PURE__*/ _let(6, $if_content2__n));
const $Panel_content__setup = ($scope) => {
	$Panel_content__open($scope);
	$Panel_content__n($scope, 1);
};
const $Panel_content__if = /*@__PURE__*/ _if(1, "<em><!><!></em>", "D%b%", $if_content2__setup);
const $Panel_content__isOpen = ($scope, isOpen) => $Panel_content__if($scope, isOpen ? 0 : 1);
const $Panel_content__tag_input_label = /*@__PURE__*/ _const(5, $if_content2__label);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__isOpen($scope, $temp.isOpen);
	$Panel_content__tag_input_label($scope, $temp.label);
};
const $Panel_content = _content$1("a1", $Panel_content__template, $Panel_content__walks, $Panel_content__setup, $Panel_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $open__OR__Tag = /*@__PURE__*/ _or_setup("a5", 12, ($scope) => $dynamicTag($scope, $scope.l, ($_) => ({
	isOpen: !$scope.i,
	label: "y"
})));
const $open__closure = /*@__PURE__*/ _closure($Panel_content__open);
const $open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(8, ($scope) => {
	$open__OR__Tag($scope);
	$open__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.i);
}));
