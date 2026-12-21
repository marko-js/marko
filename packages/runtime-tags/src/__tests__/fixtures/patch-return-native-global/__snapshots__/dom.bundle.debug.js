// named.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_p = /*@__PURE__*/ _const("input_p", ($scope) => _return($scope, $scope.input_p));
const $input$1 = ($scope, input) => $input_p($scope, input.p);
var named_default = /*@__PURE__*/ _template("__tests__/named.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = "<!><!><!><p> </p><!><!>";
const $walks = "b1b%bD l%c";
const $setup = ($_) => {};
_dynamic_tag_var_resume("#text/0");
const $inputshowbutton_content = /*@__PURE__*/ _content("__tests__/template.marko/content#3", "x");
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputshowbutton_content, ($_) => $if_content__el);
const $if_content__input_show = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_show#6", /*@__PURE__*/ _if_closure("#text/4", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_show && "button")));
const $if_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.el().textContent = "clicked";
}));
const $if_content__setup = ($scope) => {
	$if_content__input_show._($scope);
	$if_content__setup__script($scope);
};
const $if_content__el = _var_resume("__tests__/template.marko/var/el#1", /*@__PURE__*/ _fill("__tests__/template.marko/var/el#1", /*@__PURE__*/ _const("el")));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $name);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2");
const $name__$global_g = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_g#4", /*@__PURE__*/ _global_or(10, ($scope) => _text($scope["#text/3"], $scope.name + _debug_global_read($scope.$global, "g")), "#scopeOffset/1"), "g");
const $name = _var_resume("__tests__/template.marko/var/name#0", /*@__PURE__*/ _const("name", ($scope) => {
	$dynamicTag2($scope, $scope.name);
	$name__$global_g($scope);
}));
const $if = /*@__PURE__*/ _if("#text/4", "<!><!><button class=check>Click</button>", "b1b ", $if_content__setup);
const $input_on = ($scope, input_on) => {
	$dynamicTag($scope, input_on ? named_default : named_default, ($_) => ({ p: input_on ? "b" : "i" }));
	$if($scope, input_on ? 0 : 1);
};
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_show($scope, input.show);
};
const $input_show = /*@__PURE__*/ _const("input_show", $if_content__input_show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
