// child.marko
const $template = "<b> </b>";
const $walks = "D l";
const $setup = ($_) => {};
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, "D l", 0, $input);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const Child = /*@__PURE__*/ _load_template("__tests__/child.marko", ($_) => import("./child.mjs").then((mod) => mod.default));
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_label.mjs"), "ready:__tests__/child.marko");
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#0", "input_label/7", ($scope) => $load_Child_tag_input_label($scope["#childScope/1"], $scope._.input_label));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $n = _fill_resume("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/5", ($scope) => $dynamicTag($scope, $scope.n ? null : Child, ($_) => ({ label: "static" }))));
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<!><!><!>", "b%/&", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1");
const $p = _fill_resume("__tests__/template.marko/fill/p#2", /*@__PURE__*/ _fill_let("p/6", ($scope) => $await_promise($scope, $scope.p)));
function $setup($scope) {
	$await_content($scope);
	$n($scope, 0);
	$p($scope, resolveAfter("x"));
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];
