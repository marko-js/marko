// tags/rows.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $for_content__input_error__OR__input_label__OR__item__script = _script_patch(_filled_id("__tests__/tags/rows.marko/effect/input_error+input_label+item#0 ^input_error ^input_label"), ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs[`row${$scope.item}`] = (runs[`row${$scope.item}`] || 0) + 1;
		console.log("row", $scope.item, String($scope._.input_error), $scope._.input_label);
	}
});
const $for_content__input_error__OR__input_label__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/rows.marko/setup/input_error+input_label+item#2", 3, $for_content__input_error__OR__input_label__OR__item__script, 2);
const $for_content__input_error = /*@__PURE__*/ _for_closure("#text/0", $for_content__input_error__OR__input_label__OR__item, 5);
const $for_content__setup = ($scope) => {
	$for_content__input_error._($scope);
	$for_content__input_label._($scope);
};
const $for_content__input_label = /*@__PURE__*/ _for_closure("#text/0", $for_content__input_error__OR__input_label__OR__item, 6);
const $for_content__item = /*@__PURE__*/ _const("item", ($scope) => {
	_text($scope["#text/0"], $scope.item);
	$for_content__input_error__OR__input_label__OR__item($scope);
});
const $for_content__$params = $for_content__item;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<u> </u>", "D ", $for_content__setup, $for_content__$params);
function $setup$2($scope) {
	$for($scope, [[1, 2]]);
}
const $input$2 = ($scope, input) => {
	$input_error$2($scope, input.error);
	$input_label$1($scope, input.label);
};
const $input_error$2 = /*@__PURE__*/ _const("input_error", $for_content__input_error);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $for_content__input_label);
var rows_default = /*@__PURE__*/ _template("__tests__/tags/rows.marko", $template$2, "b%c", $setup$2, $input$2);

// tags/panel.marko
const $Message_content__walks = "D l";
const $Message_content__template = "<em> </em>";
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(message) {
	throw new Error(message);
}
const $Message_content__text__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/text#5 text"), ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs.define = (runs.define || 0) + 1;
		console.log("define", $scope.text);
	}
});
const $Message_content__text = /*@__PURE__*/ _const("text", ($scope) => {
	_text($scope["#text/0"], $scope.text);
	$Message_content__text__script($scope);
});
const $Message_content__$params = ($scope, $params2) => $Message_content__$temp($scope, $params2[0]);
const $Message_content__$temp = ($scope, $temp) => $Message_content__text($scope, $temp.text);
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#3", "input_error/8", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#1", "input_label/6", ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label), 0, "__tests__/tags/panel.marko/subscribers/input_label#6", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__input_content($scope);
	$setup$2($scope["#childScope/0"]);
};
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2");
const $catch_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_content#2", "input_content/7", ($scope) => $catch_content__dynamicTag($scope, $scope._.input_content), 0, "__tests__/tags/panel.marko/subscribers/input_content#7", 0);
const $catch_content__err = ($scope, err) => {
	$input_error$2($scope["#childScope/0"], err);
	$Message_content__text($scope["#childScope/1"], String(err));
};
const $catch_content__$params = $catch_content__err;
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#0", /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!><!>`)($template$2, $Message_content__template), /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&%c`)("b%c", $Message_content__walks), $catch_content__setup, $catch_content__$params);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_label($scope, input.label);
	$input_content($scope, input.content);
	$input_error$1($scope, input.error);
};
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_content__closure = /*@__PURE__*/ _closure($catch_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error$1 = /*@__PURE__*/ _const("input_error", $input_error__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $panel_content__label__script = _script("__tests__/template.marko/effect/label#2", ($scope) => {
	{
		const runs = globalThis.effectRunsByShape ||= {};
		runs.content = (runs.content || 0) + 1;
		console.log("content", $scope._.label);
	}
});
const $panel_content__label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/label#3", "label/6", ($scope) => {
	_text($scope["#text/0"], $scope._.label);
	$panel_content__label__script($scope);
});
const $panel_content__setup = $panel_content__label;
const $panel_content = _content_resume("__tests__/template.marko/content#1", "<i> </i>", "D ", $panel_content__setup);
const $label__closure = /*@__PURE__*/ _closure($panel_content__label);
const $label = /*@__PURE__*/ _fill("__tests__/template.marko/fill/label#4", /*@__PURE__*/ _fill_let("label/5", ($scope) => {
	$input_label($scope["#childScope/1"], $scope.label);
	$label__closure($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_content($scope["#childScope/1"], $panel_content($scope));
	$label($scope, "label");
	$setup__script($scope);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/1"], input_error);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
