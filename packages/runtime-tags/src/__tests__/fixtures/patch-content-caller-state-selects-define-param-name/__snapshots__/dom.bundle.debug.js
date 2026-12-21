// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<div><span> </span>${_w0}</div>`)($Actions_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `E l/${_w0}&l`)($Actions_content__walks);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_actions = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_actions#1", "input_actions/7", ($scope) => $if_content__dynamicTag($scope, $scope._._.input_actions), ($scope) => $scope._._, "__tests__/tags/text-area.marko/subscribers/input_actions#3", 0);
const $if_content__setup = $if_content__input_actions;
const $Actions_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $Actions_content__error = ($scope, error) => $Actions_content__if($scope, error ? 0 : 1);
const $Actions_content__$params = ($scope, $params2) => $Actions_content__$temp($scope, $params2[0]);
const $Actions_content__$temp = ($scope, $temp) => $Actions_content__error($scope, $temp.error);
const $input_error = ($scope, input_error) => _text($scope["#text/0"], input_error);
function $setup$1($scope) {
	$scope["#childScope/1"]._ = $scope;
}
const $input_open$1 = ($scope, input_open) => $Actions_content__error($scope["#childScope/1"], input_open);
const $input$1 = ($scope, input) => {
	$input_actions($scope, input.actions);
	$input_error($scope, input.error);
	$input_open$1($scope, input.open);
};
const $input_actions__closure = /*@__PURE__*/ _closure($if_content__input_actions);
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
