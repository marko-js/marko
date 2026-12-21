// tags/holder.marko
const $template$2 = "<button>read</button>";
const $walks$2 = " b";
const $setup__script = _script("__tests__/tags/holder.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope.input_options.theme());
}));
const $setup$2 = $setup__script;
const $input$2 = ($scope, input) => $input_options($scope, input.options);
const $input_options = /*@__PURE__*/ _const("input_options");
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$2, " b", $setup$2, $input$2);

// tags/shown.marko
const $template$1 = "<b> </b>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $theme__script = _script_patch(_filled_id("__tests__/tags/shown.marko/effect/theme#0 theme"), ($scope) => {
	globalThis.lastTheme = $scope.theme();
	console.log(globalThis.lastTheme);
});
const $theme$1 = /*@__PURE__*/ _const("theme", ($scope) => {
	_text($scope["#text/0"], $scope.theme());
	$theme__script($scope);
});
const $input_theme = $theme$1;
const $input$1 = ($scope, input) => $input_theme($scope, input.theme);
var shown_default = /*@__PURE__*/ _template("__tests__/tags/shown.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "waiting");
const $await_content__theme = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/theme#8", "theme/8", ($scope) => $input_theme($scope["#childScope/0"], $scope._._.theme), ($scope) => $scope._._);
const $await_content__setup = $await_content__theme;
const $if_content__theme = /*@__PURE__*/ _register("__tests__/template.marko/setup/theme#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_options($scope["#childScope/0"], { theme: $scope._.theme })));
const $if_content__setup = ($scope) => {
	$if_content__theme._($scope);
	$setup$2($scope["#childScope/0"]);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_pending = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_pending#1", "input_pending/7", ($scope) => $try_content__await_promise($scope, $scope._.input_pending));
const $try_content__setup = ($scope) => {
	$try_content__input_pending($scope);
	$await_content($scope);
};
const $theme2__closure = /*@__PURE__*/ _closure($await_content__theme);
const $theme2 = /*@__PURE__*/ _const("theme", ($scope) => {
	$if_content__theme($scope);
	$theme2__closure($scope);
});
const $setup__$global_theme = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_theme#3", ($scope) => $theme2($scope, $theme($scope)), "theme");
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_theme($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_pending($scope, input.pending);
};
const $input_pending__closure = /*@__PURE__*/ _closure($try_content__input_pending);
const $input_pending = /*@__PURE__*/ _const("input_pending", $input_pending__closure);
const $theme = _bind_global("__tests__/template.marko/fn/$theme#0", ($scope) => function() {
	return $scope.$global.theme;
}, "theme");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
