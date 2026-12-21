// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/child/index.marko
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $countbi_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child/index.marko/subscribe/input_label#2", "input_label/6", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/tags/child/index.marko/subscribers/input_label#4", 0);
const $countbi_content__setup = $countbi_content__input_label;
const $countbi_content = /*@__PURE__*/ _content("__tests__/tags/child/index.marko/content#1", " ", " ", $countbi_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $countbi_content);
const $count = /*@__PURE__*/ _fill("__tests__/tags/child/index.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/5", ($scope) => $dynamicTag($scope, $scope.count ? "b" : "i")));
const $setup__script = _script("__tests__/tags/child/index.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($countbi_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child/index.marko", $template, $walks, $setup, $input);
