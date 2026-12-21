// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template$1 = "<div><!><!></div>";
const $walks$1 = "D%b%l";
const $setup$1 = ($_) => {};
const $if_content3__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Actions_content__setup($scope["#childScope/0"]);
};
const $if_content2__input_error = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_error#7", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_error)));
const $if_content2__setup = ($scope) => {
	$if_content2__input_error._($scope);
	$scope["#childScope/1"]._ = $scope._;
	$Actions_content__setup($scope["#childScope/1"]);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_actions = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_actions#2", "input_actions/9", ($scope) => $if_content__dynamicTag($scope, $scope._._.input_actions), ($scope) => $scope._._, "__tests__/tags/text-area.marko/subscribers/input_actions#5", 0);
const $if_content__setup = $if_content__input_actions;
const $Actions_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $Actions_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_show#1", "input_show/8", ($scope) => $Actions_content__if($scope, $scope._.input_show ? 0 : 1), 0, "__tests__/tags/text-area.marko/subscribers/input_show#3", 0);
const $Actions_content__setup = $Actions_content__input_show;
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Actions_content__template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Actions_content__walks), $if_content2__setup);
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$if($scope, $scope.input_error ? 0 : 1);
	$if_content2__input_error($scope);
});
const $if2 = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Actions_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Actions_content__walks), $if_content3__setup);
const $input_open$1 = ($scope, input_open) => $if2($scope, input_open ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_show($scope, input.show);
	$input_actions($scope, input.actions);
	$input_error($scope, input.error);
	$input_open$1($scope, input.open);
};
const $input_show__closure = /*@__PURE__*/ _closure($Actions_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_actions__closure = /*@__PURE__*/ _closure($if_content__input_actions);
const $input_actions = /*@__PURE__*/ _const("input_actions", $input_actions__closure);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $actions_content = _content_resume("__tests__/template.marko/content#1", "<button>send</button>");
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#2", /*@__PURE__*/ _fill_let("error/5", ($scope) => $input_error($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$input_show($scope["#childScope/0"]);
	$error($scope, undefined);
	$setup__script($scope);
}
const $input_open = ($scope, input_open) => $input_open$1($scope["#childScope/0"], input_open);
const $input = ($scope, input) => $input_open($scope, input.open);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
