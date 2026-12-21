// tags/wrap.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$2 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, "D%l", 0, $input$2);

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $wrap_content__message__script = _script("__tests__/tags/panel.marko/effect/message#7", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs.content = (runs.content || 0) + 1;
		console.log("content", $scope._.message);
	}
});
const $wrap_content__message = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/message#8", "message/7", ($scope) => {
	_text($scope["#text/0"], $scope._.message);
	$wrap_content__message__script($scope);
});
const $wrap_content__setup = $wrap_content__message;
const $wrap_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#6", "<s> </s>", "D ", $wrap_content__setup);
const $for_content__text__script = _script("__tests__/tags/panel.marko/effect/text#4", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[$scope.text] = (runs[$scope.text] || 0) + 1;
		console.log("row text", $scope.text);
	}
});
const $for_content__text = /*@__PURE__*/ _const("text", ($scope) => {
	_text($scope["#text/0"], $scope.text);
	$for_content__text__script($scope);
});
const $for_content__message__OR__item__script = _script("__tests__/tags/panel.marko/effect/message+item#5", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[$scope.item] = (runs[$scope.item] || 0) + 1;
		console.log("row", $scope.item, $scope._.message);
	}
});
const $for_content__message__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/message+item#15", 3, ($scope) => {
	$for_content__text($scope, `${$scope.item}:${$scope._.message}`);
	$for_content__message__OR__item__script($scope);
});
const $for_content__message = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/message#14", /*@__PURE__*/ _for_closure("#text/1", $for_content__message__OR__item, 7));
const $for_content__setup = $for_content__message;
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__message__OR__item);
const $for_content__$params = $for_content__item;
const $if_content__message__script = _script("__tests__/tags/panel.marko/effect/message#3", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs.if = (runs.if || 0) + 1;
		console.log("if", $scope._.message);
	}
});
const $if_content__message = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/message#12", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_text($scope["#text/0"], $scope._.message);
	$if_content__message__script($scope);
}));
const $if_content__setup = $if_content__message;
const $catch_content__if = /*@__PURE__*/ _if("#text/0", "<i> </i>", "D ", $if_content__setup);
const $catch_content__message__closure = /*@__PURE__*/ _closure($wrap_content__message);
const $catch_content__message = /*@__PURE__*/ _const("message", ($scope) => {
	$catch_content__if($scope, $scope.message ? 0 : 1);
	$if_content__message($scope);
	$for_content__message($scope);
	$catch_content__message__closure($scope);
});
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<u> </u>", "D ", $for_content__setup, $for_content__$params);
const $catch_content__setup = ($scope) => {
	$input_content_direct($scope["#childScope/2"], $wrap_content($scope));
	$catch_content__for($scope, [[1, 2]]);
};
const $catch_content__$params = ($scope, err) => $catch_content__message($scope, err?.message);
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#2", /*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}`)($template$2), /*@__PURE__*/ ((_w0) => `b%b%b/${_w0}&`)("D%l"), $catch_content__setup, $catch_content__$params);
const $try_content__input_error__OR__input_label = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_error+input_label#10", 1, ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : $scope._.input_label));
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#0", "input_error/5", $try_content__input_error__OR__input_label);
const $try_content__setup = ($scope) => {
	$try_content__input_error($scope);
	$try_content__input_label($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#1", "input_label/6", $try_content__input_error__OR__input_label);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_error$1($scope, input.error);
	$input_label($scope, input.label);
};
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error$1 = /*@__PURE__*/ _const("input_error", $input_error__closure);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $label = /*@__PURE__*/ _fill("__tests__/template.marko/fill/label#1", /*@__PURE__*/ _fill_let("label/5", ($scope) => $input_label($scope["#childScope/1"], $scope.label)));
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
