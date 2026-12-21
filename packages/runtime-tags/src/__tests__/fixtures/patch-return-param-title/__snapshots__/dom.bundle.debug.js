// tags/named.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup$2 = ($_) => {};
const $input_p = /*@__PURE__*/ _const("input_p", ($scope) => {
	_text($scope["#text/0"], $scope.input_p);
	_return($scope, $scope.input_p);
});
const $input$2 = ($scope, input) => $input_p($scope, input.p);
var named_default = /*@__PURE__*/ _template("__tests__/tags/named.marko", $template$2, "D l", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/tabs.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__tab_content = /*@__PURE__*/ _register("__tests__/tags/tabs.marko/setup/tab_content#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.tab_content)));
const $if_content__setup = $if_content__tab_content;
const $for_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $for_content__input_sel = /*@__PURE__*/ _register("__tests__/tags/tabs.marko/setup/input_sel#1", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.input_sel % 2 === $scope["#LoopKey"] ? 0 : 1), 5));
const $for_content__setup = $for_content__input_sel;
const $for_content__$params = ($scope, tab) => {
	_text($scope["#text/0"], tab?.title);
	$for_content__tab_content($scope, tab?.content);
};
const $for_content__tab_content = /*@__PURE__*/ _const("tab_content", $if_content__tab_content);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<small> </small><!><!>", "D l%", $for_content__setup, $for_content__$params);
const $input_tab = ($scope, input_tab) => $for($scope, [input_tab]);
const $input$1 = ($scope, input) => {
	$input_tab($scope, input.tab);
	$input_sel($scope, input.sel);
};
const $input_sel = /*@__PURE__*/ _const("input_sel", $for_content__input_sel);
var tabs_default = /*@__PURE__*/ _template("__tests__/tags/tabs.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b1b%b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $tab_content = _content_resume("__tests__/template.marko/content#1", "x");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $v);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2");
const $input_a__OR__v = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_a+v#3", 11, ($scope) => $input_tab($scope["#childScope/3"], attrTag({
	title: $scope.v ?? $scope.input_a,
	content: $tab_content($scope)
})), 1, "#scopeOffset/1");
const $v = _var_resume("__tests__/template.marko/var/v#0", /*@__PURE__*/ _fill("__tests__/template.marko/var/v#0", /*@__PURE__*/ _const("v", ($scope) => {
	$dynamicTag2($scope, $scope.v);
	$input_a__OR__v($scope);
})));
const $input_on__OR__input_a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_a#2", 8, ($scope) => $dynamicTag($scope, $scope.input_on && named_default, ($_) => ({ p: $scope.input_a })));
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", ($scope) => {
	$input_on__OR__input_a($scope);
	$input_a__OR__v($scope);
});
const $input_b = ($scope, input_b) => $input_sel($scope["#childScope/3"], input_b);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
