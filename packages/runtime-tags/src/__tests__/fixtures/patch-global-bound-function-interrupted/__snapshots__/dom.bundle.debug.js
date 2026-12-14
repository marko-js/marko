// lazy.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_text__OR__highlight = /*@__PURE__*/ _or(7, ($scope) => _html($scope, $scope.highlight($scope.input_text), "#text/0"), "__tests__/lazy.marko_0_input_text#5_highlight#6/setup");
const $highlight2 = /*@__PURE__*/ _const("highlight", $input_text__OR__highlight);
const $input_match__$global_user = /*@__PURE__*/ _fill_global("__tests__/lazy.marko_0_input_match#3_$global_user#6", ($scope) => $highlight2($scope, $highlight($scope)), 4, "user", "theme", _global_path);
const $input_match = /*@__PURE__*/ _const("input_match", $input_match__$global_user);
const $input_text = /*@__PURE__*/ _const("input_text", $input_text__OR__highlight);
const $input$1 = ($scope, input) => {
	$input_match($scope, input.match);
	$input_text($scope, input.text);
};
const $highlight = ($scope) => function(text) {
	return text.replace($scope.input_match, (m) => `<b class=${_debug_global_read($scope.$global, "user").theme}>${m}</b>`);
};
_bind_global("__tests__/lazy.marko_0/highlight input_match", $highlight, "user", "theme", _global_path);
var lazy_default = /*@__PURE__*/ _template("__tests__/lazy.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<button>edit</button><!><!>";
const $walks = " b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "waiting");
const $await_content__text = /*@__PURE__*/ _closure_get("text/7", ($scope) => $input_text($scope["#childScope/0"], $scope._._.text), "__tests__/template.marko_2_text#0:5/subscribe", ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__text($scope);
	$input_match($scope["#childScope/0"], /x/g);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_pending = /*@__PURE__*/ _closure_get("input_pending/6", ($scope) => $try_content__await_promise($scope, $scope._.input_pending), "__tests__/template.marko_1_input_pending#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_pending($scope);
	$await_content($scope);
};
const $text__closure = /*@__PURE__*/ _closure($await_content__text);
const $text = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_text#5/fill", "text/5", $text__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$text($scope, "xa");
}));
function $setup($scope) {
	$text($scope, "axbx");
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_pending($scope, input.pending);
const $input_pending__closure = /*@__PURE__*/ _closure($try_content__input_pending);
const $input_pending = /*@__PURE__*/ _const("input_pending", $input_pending__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
