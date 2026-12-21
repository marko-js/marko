// tags/wrap.marko
const $template$2 = "<!><!><!><!>";
const $walks$2 = "b%b%c";
const $setup$2 = ($_) => {};
const $if_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content2__input_body = /*@__PURE__*/ _register("__tests__/tags/wrap.marko/setup/input_body#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content2__dynamicTag($scope, $scope._.input_body)));
const $if_content2__setup = $if_content2__input_body;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_body = /*@__PURE__*/ _register("__tests__/tags/wrap.marko/setup/input_body#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_body)));
const $if_content__setup = $if_content__input_body;
const $if = /*@__PURE__*/ _if("#text/0", "<section><!></section>", "D%", $if_content__setup);
const $input_open = ($scope, input_open) => $if($scope, input_open ? 0 : 1);
const $if2 = /*@__PURE__*/ _if("#text/1", "<article><!></article>", "D%", $if_content2__setup);
const $input_other = ($scope, input_other) => $if2($scope, input_other ? 0 : 1);
const $input$2 = ($scope, input) => {
	$input_open($scope, input.open);
	$input_body($scope, input.body);
	$input_other($scope, input.other);
};
const $input_body = /*@__PURE__*/ _const("input_body", ($scope) => {
	$if_content__input_body($scope);
	$if_content2__input_body($scope);
});
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, $walks$2, 0, $input$2);

// tags/text-area.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($walks$2);
const $body_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $body_content__input_actions = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_actions#1", "input_actions/7", ($scope) => $body_content__dynamicTag($scope, $scope._.input_actions), 0, "__tests__/tags/text-area.marko/subscribers/input_actions#2", 0);
const $body_content__setup = $body_content__input_actions;
const $body_content = _content_resume("__tests__/tags/text-area.marko/content#0", "<!><!><!>", "b%", $body_content__setup);
const $input_error = ($scope, input_error) => {
	_text($scope["#text/0"], input_error);
	$input_open($scope["#childScope/1"], input_error);
};
function $setup$1($scope) {
	$input_body($scope["#childScope/1"], attrTag({ content: $body_content($scope) }));
}
const $input_x$1 = ($scope, input_x) => $input_other($scope["#childScope/1"], input_x);
const $input$1 = ($scope, input) => {
	$input_error($scope, input.error);
	$input_x$1($scope, input.x);
	$input_actions($scope, input.actions);
};
const $input_actions__closure = /*@__PURE__*/ _closure($body_content__input_actions);
const $input_actions = /*@__PURE__*/ _const("input_actions", $input_actions__closure);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/7", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#4", 0);
const $actions_content__setup = $actions_content__input_title;
const $actions_content = _content_resume("__tests__/template.marko/content#1", "<em>send <!></em>", "Db%", $actions_content__setup);
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#3", /*@__PURE__*/ _fill_let("error/6", ($scope) => $input_error($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$error($scope, undefined);
	$setup__script($scope);
}
const $input_x = ($scope, input_x) => $input_x$1($scope["#childScope/0"], input_x);
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_title($scope, input.title);
};
const $input_title__closure = /*@__PURE__*/ _closure($actions_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
