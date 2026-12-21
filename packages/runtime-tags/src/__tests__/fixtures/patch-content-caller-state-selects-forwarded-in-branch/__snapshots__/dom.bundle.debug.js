// tags/inner.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_actions_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_actions$1 = $dynamicTag;
const $input$2 = ($scope, input) => $input_actions$1($scope, input.actions);
var inner_default = /*@__PURE__*/ _template("__tests__/tags/inner.marko", $template$2, "D%l", 0, $input$2);

// tags/outer.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/outer.marko/setup/input_actions#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_actions$1($scope["#childScope/0"], $scope._.input_actions)));
const $if_content__setup = $if_content__input_actions;
const $if = /*@__PURE__*/ _if("#text/0", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__setup);
const $input_error = ($scope, input_error) => $if($scope, input_error ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_error($scope, input.error);
	$input_actions($scope, input.actions);
};
const $input_actions = /*@__PURE__*/ _const("input_actions", $if_content__input_actions);
var outer_default = /*@__PURE__*/ _template("__tests__/tags/outer.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)("b%c");
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/6", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#4", 0);
const $actions_content__setup = $actions_content__input_title;
const $actions_content = _content_resume("__tests__/template.marko/content#1", "<button>send <!></button>", "Db%", $actions_content__setup);
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#3", /*@__PURE__*/ _fill_let("error/5", ($scope) => $input_error($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$error($scope, undefined);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title__closure = /*@__PURE__*/ _closure($actions_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
