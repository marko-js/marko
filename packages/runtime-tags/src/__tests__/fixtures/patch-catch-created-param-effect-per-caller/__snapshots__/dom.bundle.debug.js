// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $try_content__input_error = /*@__PURE__*/ _closure_get("input_error/8", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"), "__tests__/tags/panel.marko_2_input_error#0:5/subscribe");
const $try_content__setup = $try_content__input_error;
const $catch_content__input_label__OR__input_name__script = _script_patch("__tests__/tags/panel.marko_1_input_label#0:3_input_name#0:4 ^input_label ^input_name", ($scope) => {
	{
		const runs = globalThis.effectRunsByCaller ||= {};
		runs[$scope._.input_name] = (runs[$scope._.input_name] || 0) + 1;
		console.log("effect", $scope._.input_name, $scope._.input_label);
	}
});
const $catch_content__input_label__OR__input_name = /*@__PURE__*/ _or(1, $catch_content__input_label__OR__input_name__script, "__tests__/tags/panel.marko_1_input_label#0:3_input_name#0:4/setup");
const $catch_content__input_label = /*@__PURE__*/ _closure_get("input_label/6", ($scope) => {
	_text($scope["#text/0"], $scope._.input_label);
	$catch_content__input_label__OR__input_name($scope);
}, "__tests__/tags/panel.marko_1_input_label#0:3/subscribe", 0, "__tests__/tags/panel.marko_0_input_label#3/subscribers", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__input_name($scope);
};
const $catch_content__input_name = /*@__PURE__*/ _closure_get("input_name/7", $catch_content__input_label__OR__input_name, "__tests__/tags/panel.marko_1_input_name#0:4/subscribe", 0, "__tests__/tags/panel.marko_0_input_name#4/subscribers", 0);
const $catch_content = _content_resume("__tests__/tags/panel.marko_1*content", "<em> </em>", "D ", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_label$1($scope, input.label);
	$input_name($scope, input.name);
	$input_error$1($scope, input.error);
};
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_name__closure = /*@__PURE__*/ _closure($catch_content__input_name);
const $input_name = /*@__PURE__*/ _const("input_name", $input_name__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error$1 = /*@__PURE__*/ _const("input_error", $input_error__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=rename>rename</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c");
const $label = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_label#7/fill", "label/7", ($scope) => $input_label$1($scope["#childScope/1"], $scope.label));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_name($scope["#childScope/1"], "client");
	$setup$1($scope["#childScope/2"]);
	$input_name($scope["#childScope/2"], "server");
	$label($scope, "label");
	$setup__script($scope);
}
const $input_error = ($scope, input_error) => {
	$input_error$1($scope["#childScope/1"], input_error);
	$input_error$1($scope["#childScope/2"], input_error);
};
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/2"], input_label);
const $input = ($scope, input) => {
	$input_error($scope, input.error);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
