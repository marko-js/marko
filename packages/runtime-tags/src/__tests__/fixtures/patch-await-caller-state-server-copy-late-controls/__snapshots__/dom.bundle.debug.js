// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#0", "input_label/6", ($scope) => {
	_attr_input_value_default($scope, "#input/0", $scope._.input_label);
	_attr_textarea_value_default($scope, "#textarea/2", $scope._.input_label);
	_attr_select_value_default($scope, "#select/3", $scope._.input_label);
	_attr($scope["#option/4"], "value", $scope._.input_label);
	_text($scope["#text/5"], $scope._.input_label);
});
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__input_on($scope);
};
const $await_content__input_on = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_on#1", "input_on/7", ($scope) => _attr_input_checked_default($scope, "#input/1", $scope._.input_on));
const $await_content__$params = ($scope, x) => _text($scope["#text/6"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<input class=v><input type=checkbox class=c><textarea></textarea><select><option value=L>L</option><option> </option></select><p> </p>", " b b b Db D mD ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
	$input_on$1($scope, input.on);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_on__closure = /*@__PURE__*/ _closure($await_content__input_on);
const $input_on$1 = /*@__PURE__*/ _const("input_on", $input_on__closure);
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
const $input_on = ($scope, input_on) => $input_on$1($scope["#childScope/1"], input_on);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
	$input_on($scope, input.on);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
