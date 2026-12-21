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
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/child.marko
const $template = "<!><p class=hidden>hidden <!></p><!><button class=x> </button><p> </p><!><!>";
const $walks = "bDb%l%b D lD l%c";
const $input_label = ($scope, input_label) => {
	_text($scope["#text/0"], input_label);
	_text($scope["#text/4"], input_label);
};
const $show = /*@__PURE__*/ _show("#text/1");
const $n = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/10", ($scope) => _text($scope["#text/3"], $scope.n)));
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$show($scope, false);
	$n($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/5", "<section><p>document</p></section>");
const $input_doc = ($scope, input_doc) => $if($scope, input_doc ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_doc($scope, input.doc);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
