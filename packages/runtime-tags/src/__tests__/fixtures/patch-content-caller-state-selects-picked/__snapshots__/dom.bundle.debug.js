// tags/link-button.marko
const $template$2 = "<a></a>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $if_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_icon_content = /*@__PURE__*/ _register("__tests__/tags/link-button.marko/setup/icon_content#4", /*@__PURE__*/ _if_closure("#a/0", 0, ($scope) => $if_content__dynamicTag$1($scope, $scope._.icon_content)));
const $if_content__setup$1 = $if_content__input_icon_content;
const $else_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $else_content__input_content = /*@__PURE__*/ _register("__tests__/tags/link-button.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#a/0", 1, ($scope) => $else_content__dynamicTag($scope, $scope._.input_content)));
const $else_content__setup = $else_content__input_content;
const $rest__script = _script("__tests__/tags/link-button.marko/effect/rest#0", ($scope) => _attrs_script($scope, "#a/0"));
const $rest = /*@__PURE__*/ _const("rest", ($scope) => {
	_attrs($scope, "#a/0", $scope.rest);
	$rest__script($scope);
});
const $if$1 = /*@__PURE__*/ _if("#a/0", "<!><!><!>", "b%", $if_content__setup$1, "<!><!><!>", "b%", $else_content__setup);
const $input_icon = ($scope, icon) => {
	$input_icon_content($scope, icon?.content);
	$if$1($scope, icon ? 0 : 1);
};
const $input$2 = ($scope, input) => {
	$rest($scope, (({ icon, ...rest }) => rest)(input));
	$input_content($scope, input.content);
	$input_icon($scope, input.icon);
};
const $input_content = /*@__PURE__*/ _const("input_content", $else_content__input_content);
const $input_icon_content = /*@__PURE__*/ _const("icon_content", $if_content__input_icon_content);
var link_button_default = /*@__PURE__*/ _template("__tests__/tags/link-button.marko", $template$2, " b", 0, $input$2);

// tags/text-area.marko
const $template$1 = "<div><textarea></textarea><!></div>";
const $walks$1 = "D b%l";
const $setup$1 = ($_) => {};
const $if_content2__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_error#1", "input_error/9", ($scope) => _text($scope["#text/0"], $scope._._.input_error), ($scope) => $scope._._, "__tests__/tags/text-area.marko/subscribers/input_error#7", 0);
const $if_content2__setup = $if_content2__input_error;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_actions#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions)));
const $if_content__setup = ($scope) => {
	$if_content__input_actions._($scope);
	$if_content__input_error._($scope);
};
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content2__setup);
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_error#5", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__if($scope, $scope._.input_error ? 0 : 1)));
const $input_onKeyDown__script = _script_patch(_filled_id("__tests__/tags/text-area.marko/effect/input_onKeyDown#0 input_onKeyDown"), ($scope) => _on($scope["#textarea/0"], "keydown", $scope.input_onKeyDown));
const $input_onKeyDown = /*@__PURE__*/ _const("input_onKeyDown", $input_onKeyDown__script);
const $if = /*@__PURE__*/ _if("#text/1", "<div><!><!></div>", "D%b%", $if_content__setup);
const $input_actions__OR__input_error = /*@__PURE__*/ _or_setup("__tests__/tags/text-area.marko/setup/input_actions+input_error#2", 7, ($scope) => $if($scope, $scope.input_actions || $scope.input_error ? 0 : 1));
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
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $icon_content = _content_resume("__tests__/template.marko/content#3", "<i>x</i>");
const $actions_content__input_href = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_href#2", "input_href/6", ($scope) => $input$2($scope["#childScope/0"], {
	href: $scope._.input_href,
	icon: attrTag({ content: $icon_content($scope) })
}), 0, "__tests__/template.marko/subscribers/input_href#5", 0);
const $actions_content__setup = $actions_content__input_href;
const $actions_content = _content_resume("__tests__/template.marko/content#1", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $actions_content__setup);
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#4", /*@__PURE__*/ _fill_let("error/5", ($scope) => $input_error($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$input_onKeyDown($scope["#childScope/0"]);
	$error($scope, undefined);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_href($scope, input.href);
const $input_href__closure = /*@__PURE__*/ _closure($actions_content__input_href);
const $input_href = /*@__PURE__*/ _const("input_href", $input_href__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
