// tags/icon.marko
const $template$3 = "<i> </i>";
const $walks$3 = " D l";
const $on = /*@__PURE__*/ _fill_let("__tests__/tags/icon.marko_0_on#2/fill", "on/2", ($scope) => _text($scope["#text/1"], $scope.on ? "+" : "-"));
const $setup__script$1 = _script("__tests__/tags/icon.marko_0", ($scope) => _on($scope["#i/0"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup$3($scope) {
	$on($scope, false);
	$setup__script$1($scope);
}
var icon_default = /*@__PURE__*/ _template("__tests__/tags/icon.marko", $template$3, $walks$3, $setup$3);

// tags/icon-button.marko
const $template$2 = "<button><!></button>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_icon_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_icon = $dynamicTag;
const $input$2 = ($scope, input) => $input_icon($scope, input.icon);
var icon_button_default = /*@__PURE__*/ _template("__tests__/tags/icon-button.marko", $template$2, "D%l", 0, $input$2);

// tags/text-area.marko
const $template$1 = "<div><textarea></textarea><!></div>";
const $walks$1 = "D b%l";
const $setup$1 = ($_) => {};
const $if_content2__input_error = /*@__PURE__*/ _closure_get("input_error/9", ($scope) => _text($scope["#text/0"], $scope._._.input_error), "__tests__/tags/text-area.marko_2_input_error#0:6/subscribe", ($scope) => $scope._._, "__tests__/tags/text-area.marko_0_input_error#6/subscribers", 0);
const $if_content2__setup = $if_content2__input_error;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions), "__tests__/tags/text-area.marko_1_input_actions#0:5/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_actions._($scope);
	$if_content__input_error._($scope);
};
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content2__setup);
const $if_content__input_error = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__if($scope, $scope._.input_error ? 0 : 1), "__tests__/tags/text-area.marko_1_input_error#0:6/setup");
const $input_onKeyDown__script = _script_patch("__tests__/tags/text-area.marko_0_input_onKeyDown#4 input_onKeyDown", ($scope) => _on($scope["#textarea/0"], "keydown", $scope.input_onKeyDown));
const $input_onKeyDown = /*@__PURE__*/ _const("input_onKeyDown", $input_onKeyDown__script);
const $if = /*@__PURE__*/ _if("#text/1", "<div><!><!></div>", "D%b%", $if_content__setup);
const $input_actions__OR__input_error = /*@__PURE__*/ _or(7, ($scope) => $if($scope, $scope.input_actions || $scope.input_error ? 0 : 1), "__tests__/tags/text-area.marko_0_input_actions#5_input_error#6/setup");
const $input_actions = /*@__PURE__*/ _const("input_actions", ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_actions($scope);
});
const $input_error__closure = /*@__PURE__*/ _closure($if_content2__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$input_actions__OR__input_error($scope);
	$if_content__input_error($scope);
	$input_error__closure($scope);
});
const $input$1 = ($scope, input) => {
	$input_onKeyDown($scope, input.onKeyDown);
	$input_actions($scope, input.actions);
	$input_error($scope, input.error);
};
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button><p> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& bD l`)($walks$1);
const $icon_content__setup = ($scope) => $setup$3($scope["#childScope/0"]);
const $icon_content = /*@__PURE__*/ _content("__tests__/template.marko_2*content", $template$3, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$3), $icon_content__setup);
const $actions_content__setup = ($scope) => $input_icon($scope["#childScope/0"], attrTag({ content: $icon_content($scope) }));
const $actions_content = _content_resume("__tests__/template.marko_1*content", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $actions_content__setup);
const $error = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_error#6/fill", "error/6", ($scope) => $input_error($scope["#childScope/0"], $scope.error));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$input_onKeyDown($scope["#childScope/0"]);
	$error($scope, undefined);
	$setup__script($scope);
}
const $input_title = ($scope, input_title) => _text($scope["#text/2"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
