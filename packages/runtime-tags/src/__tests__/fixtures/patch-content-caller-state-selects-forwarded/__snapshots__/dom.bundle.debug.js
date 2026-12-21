// tags/text-area.marko
const $template$2 = "<div></div>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $if_content__input_note = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_note#1", /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_note)));
const $if_content__setup = ($scope) => {
	$if_content__input_note._($scope);
	$if_content__input_actions._($scope);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_actions#2", /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions)));
const $if = /*@__PURE__*/ _if("#div/0", "<span> </span><!><!>", "D l%", $if_content__setup);
const $input_error$1 = ($scope, input_error) => $if($scope, input_error ? 0 : 1);
const $input$2 = ($scope, input) => {
	$input_error$1($scope, input.error);
	$input_note($scope, input.note);
	$input_actions$1($scope, input.actions);
};
const $input_note = /*@__PURE__*/ _const("input_note", $if_content__input_note);
const $input_actions$1 = /*@__PURE__*/ _const("input_actions", $if_content__input_actions);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$2, " b", 0, $input$2);

// tags/outer.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup$1 = ($_) => {};
const $input_error = ($scope, input_error) => $input_note($scope["#childScope/0"], input_error);
const $input_open$1 = ($scope, input_open) => $input_error$1($scope["#childScope/0"], input_open);
const $input_actions = ($scope, input_actions) => $input_actions$1($scope["#childScope/0"], input_actions);
const $input$1 = ($scope, input) => {
	$input_error($scope, input.error);
	$input_open$1($scope, input.open);
	$input_actions($scope, input.actions);
};
var outer_default = /*@__PURE__*/ _template("__tests__/tags/outer.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/7", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#4", 0);
const $actions_content__setup = $actions_content__input_title;
const $actions_content = _content_resume("__tests__/template.marko/content#1", "<button>send <!></button>", "Db%", $actions_content__setup);
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#3", /*@__PURE__*/ _fill_let("error/6", ($scope) => $input_error($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$error($scope, undefined);
	$setup__script($scope);
}
const $input_open = ($scope, input_open) => $input_open$1($scope["#childScope/0"], input_open);
const $input = ($scope, input) => {
	$input_open($scope, input.open);
	$input_title($scope, input.title);
};
const $input_title__closure = /*@__PURE__*/ _closure($actions_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
