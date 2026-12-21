// tags/child.marko
const $template = "<i> </i>";
const $walks = "D l";
const $setup = ($_) => {};
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, "D l", 0, $input);

// tags/pick.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b%bD l";
const Child = _load_template("__tests__/tags/child.marko", ($_) => import("./child.mjs").then((mod) => mod.default));
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $await_content__input_label__OR__x = /*@__PURE__*/ _or_setup("__tests__/tags/pick.marko/setup/input_label+x#2", 4, ($scope) => $await_content__dynamicTag($scope, $scope.x ? "b" : Child, ($_) => ({ label: $scope._.input_label })));
const $await_content__dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $await_content__input_label__OR__Tag = /*@__PURE__*/ _or_setup("__tests__/tags/pick.marko/setup/input_label+Tag#3", 6, ($scope) => $await_content__dynamicTag2($scope, $scope.Tag, ($_) => ({ label: $scope._.input_label })));
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/pick.marko/subscribe/input_label#0", "input_label/6", ($scope) => {
	$await_content__input_label__OR__x($scope);
	$await_content__input_label__OR__Tag($scope);
});
const $await_content__setup = $await_content__input_label;
const $await_content__Tag = /*@__PURE__*/ _const("Tag", $await_content__input_label__OR__Tag);
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	$await_content__Tag($scope, $scope.x ? "u" : Child);
	$await_content__input_label__OR__x($scope);
});
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!><!>", "b%b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/1"], $scope.input_label);
	$input_label__closure($scope);
});
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
};
var pick_default = /*@__PURE__*/ _template("__tests__/tags/pick.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/6", ($scope) => $input_promise$1($scope["#childScope/1"], $scope.p)));
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve(2));
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/1"], input_label);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
