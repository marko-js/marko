// tags/v:show-await.marko.css
var v_show_await_marko_default = "\n    .b { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19server-19copy-19late-19param-19attr-1btags-1bshow-19await-1amarko_0); }\n  ";

// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#0", "input_label/6", ($scope) => {
	_attr($scope["#p/0"], "title", $scope._.input_label);
	_attr_class($scope["#p/0"], $scope._.input_label);
	_html($scope, "<i>" + $scope._.input_label + "</i>", "#text/2");
	_text($scope["#comment/3"], $scope._.input_label);
});
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__input_color($scope);
	_style_shell($scope, "#style/4");
};
const $await_content__input_color = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_color#1", "input_color/7", ($scope) => {
	_attr_style_item($scope["#p/0"], "color", $scope._.input_color);
	_style_rule_item($scope["#style/4"], "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19server-19copy-19late-19param-19attr-1btags-1bshow-19await-1amarko_0", $scope._.input_color);
});
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p> <!----><style></style>", " D l b b ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
	$input_color$1($scope, input.color);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_color__closure = /*@__PURE__*/ _closure($await_content__input_color);
const $input_color$1 = /*@__PURE__*/ _const("input_color", $input_color__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/7", ($scope) => $input_promise$1($scope["#childScope/1"], $scope.p)));
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/1"], input_label);
const $input_color = ($scope, input_color) => $input_color$1($scope["#childScope/1"], input_color);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
	$input_color($scope, input.color);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
