// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($Actions_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($Actions_content__walks);
const $if_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_error#2", "input_error/5", ($scope) => _text($scope["#text/0"], $scope._._.input_error), ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__input_error($scope);
	$if_content__input_actions($scope);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_actions#3", "input_actions/6", ($scope) => $if_content__dynamicTag($scope, $scope._._.input_actions), ($scope) => $scope._._, "__tests__/tags/text-area.marko/subscribers/input_actions#5", 0);
const $Actions_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span><!><!>", "D l%", $if_content__setup);
const $Actions_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_error#1", "input_error/5", ($scope) => $Actions_content__if($scope, $scope._.input_error ? 0 : 1));
const $Actions_content__setup = $Actions_content__input_error;
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Actions_content__setup($scope["#childScope/0"]);
}
const $input$1 = ($scope, input) => {
	$input_error($scope, input.error);
	$input_actions($scope, input.actions);
};
const $input_error__closure = /*@__PURE__*/ _closure($Actions_content__input_error, $if_content__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
const $input_actions__closure = /*@__PURE__*/ _closure($if_content__input_actions);
const $input_actions = /*@__PURE__*/ _const("input_actions", $input_actions__closure);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>toggle</button><p> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& bD l`)($walks$1);
const $actions_content = _content_resume("__tests__/template.marko/content#1", "<button>send</button>");
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#2", /*@__PURE__*/ _fill_let("error/6", ($scope) => $input_error($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$error($scope, "bad");
	$setup__script($scope);
}
const $input_title = ($scope, input_title) => _text($scope["#text/2"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
