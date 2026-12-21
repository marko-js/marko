// tags/text-area.marko
const $template$2 = "<div></div>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_error#1", /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_error)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$if_content__input_actions._($scope);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_actions#2", /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions)));
const $if = /*@__PURE__*/ _if("#div/0", "<span> </span><!><!>", "D l%", $if_content__setup);
const $input_error$2 = /*@__PURE__*/ _const("input_error", ($scope) => {
	$if($scope, $scope.input_error ? 0 : 1);
	$if_content__input_error($scope);
});
const $input$2 = ($scope, input) => {
	$input_error$2($scope, input.error);
	$input_actions($scope, input.actions);
};
const $input_actions = /*@__PURE__*/ _const("input_actions", $if_content__input_actions);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$2, " b", 0, $input$2);

// tags/field.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<button class=mark>mark</button>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)(" b");
const $send_getter = /*@__PURE__*/ _hoist("#button/0", "ClosureScopes:1");
const $actions_content = _content_resume("__tests__/tags/field.marko/content#1", "<button>send</button>", " ", 0, 0, "ClosureScopes:1");
const $setup__script$1 = _script("__tests__/tags/field.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$send_getter($scope)().textContent += "!";
}));
function $setup$1($scope) {
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$setup__script$1($scope);
}
const $input_error$1 = ($scope, input_error) => $input_error$2($scope["#childScope/0"], input_error);
const $input$1 = ($scope, input) => $input_error$1($scope, input.error);
var field_default = /*@__PURE__*/ _template("__tests__/tags/field.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<button class=toggle>toggle</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}& b`)($walks$1, $walks$1);
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#1", /*@__PURE__*/ _fill_let("error/6", ($scope) => $input_error$1($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$error($scope, $scope.error ? undefined : "client");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup$1($scope["#childScope/1"]);
	$error($scope, undefined);
	$setup__script($scope);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/1"], input_error);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
