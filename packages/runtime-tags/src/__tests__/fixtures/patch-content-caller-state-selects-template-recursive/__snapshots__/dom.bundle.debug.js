// tags/tree.marko
const $template$1 = "<div><!><!></div>";
const $walks$1 = "D%b%l";
const $setup$1 = ($_) => {};
const $if_content2__input_actions = /*@__PURE__*/ _register("__tests__/tags/tree.marko/setup/input_actions#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_actions($scope["#childScope/0"], $scope._.input_actions)));
const $if_content2__setup = ($scope) => {
	$if_content2__input_actions._($scope);
	$if_content2__input_depth._($scope);
	$if_content2__input_open._($scope);
	$input_open$1($scope["#childScope/0"]);
};
const $if_content2__input_depth = /*@__PURE__*/ _register("__tests__/tags/tree.marko/setup/input_depth#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_depth($scope["#childScope/0"], $scope._.input_depth - 1)));
const $if_content2__input_open = /*@__PURE__*/ _register("__tests__/tags/tree.marko/setup/input_open#5", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_error($scope["#childScope/0"], $scope._.input_open)));
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/tree.marko/setup/input_actions#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions)));
const $if_content__setup = $if_content__input_actions;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_error = ($scope, input_error) => $if($scope, input_error ? 0 : 1);
const $if2 = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content2__setup);
const $input_depth = /*@__PURE__*/ _const("input_depth", ($scope) => {
	$if2($scope, $scope.input_depth ? 0 : 1);
	$if_content2__input_depth($scope);
});
const $input_actions = /*@__PURE__*/ _const("input_actions", ($scope) => {
	$if_content__input_actions($scope);
	$if_content2__input_actions($scope);
});
const $input_open$1 = /*@__PURE__*/ _const("input_open", $if_content2__input_open);
const $input$1 = ($scope, input) => {
	$input_error($scope, input.error);
	$input_actions($scope, input.actions);
	$input_depth($scope, input.depth);
	$input_open$1($scope, input.open);
};
var tree_default = /*@__PURE__*/ _template("__tests__/tags/tree.marko", $template$1, $walks$1, 0, $input$1);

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
	$input_depth($scope["#childScope/0"], 1);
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
