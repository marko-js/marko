// tags/pick.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b%bD l";
const $setup$1 = ($_) => {};
const $Tag_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/tags/pick.marko/subscribe/input_title#1", "input_title/7", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/tags/pick.marko/subscribers/input_title#2", 0);
const $Tag_content__setup = $Tag_content__input_title;
const $Tag_content = /*@__PURE__*/ _content("__tests__/tags/pick.marko/content#0", " ", " ", $Tag_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $Tag_content);
const $Tag = ($scope, Tag) => {
	_text($scope["#text/1"], Tag.toUpperCase());
	$dynamicTag($scope, Tag);
};
const $input_n$1 = ($scope, input_n) => $Tag($scope, input_n % 2 ? "b" : "i");
const $input$1 = ($scope, input) => {
	$input_n$1($scope, input.n);
	$input_title$1($scope, input.title);
};
const $input_title__closure = /*@__PURE__*/ _closure($Tag_content__input_title);
const $input_title$1 = /*@__PURE__*/ _const("input_title", $input_title__closure);
var pick_default = /*@__PURE__*/ _template("__tests__/tags/pick.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=inc>inc</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/6", ($scope) => $input_n$1($scope["#childScope/1"], $scope.n)));
const $input_n = $n;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
const $setup = $setup__script;
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/1"], input_title);
const $input = ($scope, input) => {
	$input_n($scope, input.n);
	$input_title($scope, input.title);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
