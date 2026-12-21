// tags/panel.marko
const $Message_content__walks = "D l%c";
const $Message_content__template = "<i> </i><!><!>";
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $for_content__text__OR__item__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/text+item#5 ^text"), ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[$scope._.text + $scope.item] = (runs[$scope._.text + $scope.item] || 0) + 1;
	}
});
const $for_content__text__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/text+item#9", 3, $for_content__text__OR__item__script);
const $for_content__text = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/text#8", /*@__PURE__*/ _for_closure("#text/1", $for_content__text__OR__item, 7));
const $for_content__setup = $for_content__text;
const $for_content__item = /*@__PURE__*/ _const("item", ($scope) => {
	_text($scope["#text/0"], $scope.item);
	$for_content__text__OR__item($scope);
});
const $for_content__$params = $for_content__item;
const $Message_content__detail__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/detail#3 detail"), ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[$scope.detail] = (runs[$scope.detail] || 0) + 1;
	}
});
const $Message_content__detail = /*@__PURE__*/ _const("detail", ($scope) => {
	_text($scope["#text/0"], $scope.detail);
	$Message_content__detail__script($scope);
});
const $Message_content__err_message__OR__text = /*@__PURE__*/ _or(5, ($scope) => $Message_content__detail($scope, `${$scope.text}: ${$scope._.err_message}`));
const $Message_content__err_message = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/err_message#4", "err_message/5", $Message_content__err_message__OR__text);
const $Message_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<u> </u>", "D ", $for_content__setup, $for_content__$params);
const $Message_content__setup = ($scope) => {
	$Message_content__err_message($scope);
	$Message_content__for($scope, [[1, 2]]);
};
const $Message_content__text = /*@__PURE__*/ _const("text", ($scope) => {
	$Message_content__err_message__OR__text($scope);
	$for_content__text($scope);
});
const $Message_content__$params = ($scope, $params3) => $Message_content__$temp($scope, $params3[0]);
const $Message_content__$temp = ($scope, $temp) => $Message_content__text($scope, $temp.text);
const $catch_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope;
	$Message_content__setup($scope["#childScope/0"]);
	$scope["#childScope/1"]._ = $scope;
	$Message_content__setup($scope["#childScope/1"]);
	$Message_content__text($scope["#childScope/1"], "k");
};
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($Message_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", ($scope) => {
	$Message_content__text($scope["#childScope/0"], $scope.err_message);
	$catch_content__err_message__closure($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#1", /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<!>`)($Message_content__template, $Message_content__template), /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&b`)($Message_content__walks, $Message_content__walks), $catch_content__setup, $catch_content__$params);
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#0", "input_error/4", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => $input_error$1($scope, input.error);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error$1 = /*@__PURE__*/ _const("input_error", $input_error__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $label = /*@__PURE__*/ _fill("__tests__/template.marko/fill/label#1", /*@__PURE__*/ _fill_let("label/5"));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$label($scope, "label");
	$setup__script($scope);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/1"], input_error);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
