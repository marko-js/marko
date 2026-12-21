// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
_dynamic_tag_var_resume("#text/0");
const $inputtype_content = _content_resume("__tests__/template.marko/content#2", "body");
const $el_getter = /*@__PURE__*/ _hoist("el", "BranchScopes:#text/0");
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputtype_content, ($_) => $if_content__el);
const $if_content__input_type = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_type#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_type)));
const $if_content__setup = $if_content__input_type;
const $if_content__el = _var_resume("__tests__/template.marko/var/el#1", /*@__PURE__*/ _fill("__tests__/template.marko/var/el#1", /*@__PURE__*/ _const("el", ($scope) => _debug_assert_hoist($scope.el))));
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b1", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => $el_getter($scope)()?.setAttribute("data-mounted", ""));
const $setup = $setup__script;
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_type($scope, input.type);
};
const $input_type = /*@__PURE__*/ _const("input_type", $if_content__input_type);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
