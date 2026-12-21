// tags/child.marko
const $template$1 = "<script>window.fromChild = (window.fromChild || 0) + 1<\/script><style>.c { color: red }</style><p class=\"c x\"> </p><!><!>";
const $walks$1 = " b bD l%c";
function $setup$1($scope) {
	_attr_nonce($scope, "#script/0");
	_attr_nonce($scope, "#style/1");
}
const $input_label$1 = ($scope, input_label) => _text($scope["#text/2"], input_label);
const $if$1 = /*@__PURE__*/ _if("#text/3", "<section><p>document</p></section>");
const $input_doc = ($scope, input_doc) => $if$1($scope, input_doc ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_label$1($scope, input.label);
	$input_doc($scope, input.doc);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_doc($scope["#childScope/0"]);
};
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/0"], $scope.input_label);
	$if_content__input_label($scope);
});
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
