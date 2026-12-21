// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_title#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_title)));
const $if_content__setup = $if_content__input_title;
const $if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $input_on = ($scope, input_on) => $if($scope, input_on ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_on($scope, input.on);
	$input_title$1($scope, input.title);
};
const $input_title$1 = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)("b%c");
const $input_title = ($scope, input_title) => {
	_attr_class($scope["#main/0"], input_title);
	$input_title$1($scope["#childScope/1"], input_title);
};
function $setup($scope) {
	$input_on($scope["#childScope/1"], globalThis.__PATCH_CHILD_BRANCH_SHOWN__);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
