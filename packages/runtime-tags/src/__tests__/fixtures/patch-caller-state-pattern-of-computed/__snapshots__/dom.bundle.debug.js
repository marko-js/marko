// tags/lazy.marko
const $template = "<i>lazy</i>";
const $walks = "b";
const $setup = ($_) => {};
var lazy_default = /*@__PURE__*/ _template("__tests__/tags/lazy.marko", $template, "b");

// tags/pick.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b%bD l";
const $setup$1 = ($_) => {};
const Lazy = /*@__PURE__*/ _load_template("__tests__/tags/lazy.marko", ($_) => import("./lazy.mjs").then((mod) => mod.default));
const $tag_content__label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/pick.marko/subscribe/label#1", "label/9", ($scope) => _text($scope["#text/0"], $scope._.label.toUpperCase()), 0, "__tests__/tags/pick.marko/subscribers/label#2", 0);
const $tag_content__setup = $tag_content__label;
const $tag_content = /*@__PURE__*/ _content("__tests__/tags/pick.marko/content#0", " ", " ", $tag_content__setup);
_content_closures_resume($tag_content);
const $pattern2 = ($scope, $pattern) => {
	$dynamicTag($scope, $pattern.tag);
	$label($scope, $pattern.label);
};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $tag_content);
const $label__closure = /*@__PURE__*/ _closure($tag_content__label);
const $label = /*@__PURE__*/ _const("label", $label__closure);
const $input_n$1 = ($scope, input_n) => $pattern2($scope, {
	tag: input_n % 2 ? "b" : Lazy,
	label: "n" + input_n
});
const $input_title$1 = ($scope, input_title) => _text($scope["#text/1"], input_title);
const $input$1 = ($scope, input) => {
	$input_n$1($scope, input.n);
	$input_title$1($scope, input.title);
};
var pick_default = /*@__PURE__*/ _template("__tests__/tags/pick.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=inc>inc</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/6", ($scope) => $input_n$1($scope["#childScope/1"], $scope.n)));
const $input_n = $n;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, $scope.n + 2);
}));
const $setup = $setup__script;
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/1"], input_title);
const $input = ($scope, input) => {
	$input_n($scope, input.n);
	$input_title($scope, input.title);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
