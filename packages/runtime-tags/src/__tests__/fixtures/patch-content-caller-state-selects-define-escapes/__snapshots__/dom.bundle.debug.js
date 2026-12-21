// tags/holder.marko
const $template$2 = "<section><!></section>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_render_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_render = $dynamicTag;
const $input$2 = ($scope, input) => $input_render($scope, input.render);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$2, "D%l", 0, $input$2);

// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template$1 = "<div><!><!></div>";
const $walks$1 = "D%b%l";
const $if_content2__Actions = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_render($scope["#childScope/0"], $scope._.Actions));
const $if_content2__setup = $if_content2__Actions;
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_error#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_error)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$scope["#childScope/1"]._ = $scope._;
	$Actions_content__setup($scope["#childScope/1"]);
};
const $Actions_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Actions_content__input_actions = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_actions#1", "input_actions/8", ($scope) => $Actions_content__dynamicTag($scope, $scope._.input_actions), 0, "__tests__/tags/text-area.marko/subscribers/input_actions#2", 0);
const $Actions_content__setup = $Actions_content__input_actions;
const $Actions_content = _content_resume("__tests__/tags/text-area.marko/content#0", $Actions_content__template, $Actions_content__walks, $Actions_content__setup);
const $Actions = /*@__PURE__*/ _const("Actions");
function $setup$1($scope) {
	$Actions($scope, { content: $Actions_content($scope) });
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Actions_content__template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Actions_content__walks), $if_content__setup);
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$if($scope, $scope.input_error ? 0 : 1);
	$if_content__input_error($scope);
});
const $if2 = /*@__PURE__*/ _if("#text/1", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content2__setup);
const $input_open$1 = ($scope, input_open) => $if2($scope, input_open ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_actions($scope, input.actions);
	$input_error($scope, input.error);
	$input_open$1($scope, input.open);
};
const $input_actions__closure = /*@__PURE__*/ _closure($Actions_content__input_actions);
const $input_actions = /*@__PURE__*/ _const("input_actions", $input_actions__closure);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, $setup$1, $input$1);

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
	$setup$1($scope["#childScope/0"]);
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
