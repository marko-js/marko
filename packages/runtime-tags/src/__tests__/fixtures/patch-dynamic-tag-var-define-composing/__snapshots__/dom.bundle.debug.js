// tags/label-text.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_label$1 = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
var label_text_default = /*@__PURE__*/ _template("__tests__/tags/label-text.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b1bD l";
_dynamic_tag_var_resume("#text/0");
const $Other_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#5", "input_label/11", ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#8", 1);
const $Other_content__setup = ($scope) => {
	$Other_content__input_label($scope);
	_return($scope, -1);
};
const $Other_content = _content_resume("__tests__/template.marko/content#4", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), /*@__PURE__*/ _debug_return_setup($Other_content__setup));
const $Counter_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/11", ($scope) => _text($scope["#text/1"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#8", 0);
const $Counter_content__n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#7", /*@__PURE__*/ _fill_let("n/3", ($scope) => {
	_text($scope["#text/2"], $scope.n);
	_return($scope, $scope.n);
}));
const $Counter_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$Counter_content__n($scope, +$scope.n + 1);
}));
const $Counter_content__setup = ($scope) => {
	$Counter_content__input_label($scope);
	$Counter_content__n($scope, 0);
	$Counter_content__setup__script($scope);
};
const $Counter_content = _content_resume("__tests__/template.marko/content#1", "<button class=inc><!> <!></button>", " D%c%", /*@__PURE__*/ _debug_return_setup($Counter_content__setup));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $count);
const $input_label__OR__input_which__OR__Counter__OR__Other = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+input_which+Counter+Other#6", 9, ($scope) => $dynamicTag($scope, $scope.input_which ? $scope.Counter : $scope.Other, ($_) => ({ label: $scope.input_label })), 3);
const $Counter = /*@__PURE__*/ _const("Counter", $input_label__OR__input_which__OR__Counter__OR__Other);
const $Other = /*@__PURE__*/ _const("Other", $input_label__OR__input_which__OR__Counter__OR__Other);
function $setup($scope) {
	$Counter($scope, { content: $Counter_content($scope) });
	$Other($scope, { content: $Other_content($scope) });
}
const $count = _var_resume("__tests__/template.marko/var/count#0", /*@__PURE__*/ _fill("__tests__/template.marko/var/count#0", ($scope, count) => _text($scope["#text/2"], count)));
const $input_label__closure = /*@__PURE__*/ _closure($Counter_content__input_label, $Other_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_label__OR__input_which__OR__Counter__OR__Other($scope);
	$input_label__closure($scope);
});
const $input_which = /*@__PURE__*/ _const("input_which", $input_label__OR__input_which__OR__Counter__OR__Other);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_which($scope, input.which);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
