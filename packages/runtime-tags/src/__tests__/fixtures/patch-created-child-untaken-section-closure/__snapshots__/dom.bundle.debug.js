// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_start._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_doc($scope["#childScope/0"]);
};
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_start$1($scope["#childScope/0"], $scope._.input_start)));
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/0"], $scope.input_label);
	$if_content__input_label($scope);
});
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/child.marko
const $template = "<button class=x>toggle</button><!><!><!>";
const $walks = " b%b%c";
const $if_content__k = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.k));
const $if_content__setup = ($scope) => {
	$if_content__k._($scope);
	$if_content__label._($scope);
};
const $if_content__label = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/label#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/1"], $scope._.label)));
const $k = /*@__PURE__*/ _const("k");
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$k($scope, 5);
	$setup__script($scope);
}
const $label = /*@__PURE__*/ _const("label", $if_content__label);
const $input_label = ($scope, input_label) => $label($scope, input_label + "!");
const $if = /*@__PURE__*/ _if("#text/1", "<p class=o><!> <!></p>", "D%c%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/10", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $input_start = ($scope, input_start) => $open($scope, input_start % 2 === 0);
const $if2 = /*@__PURE__*/ _if("#text/2", "<section><p>document</p></section>");
const $input_doc = ($scope, input_doc) => $if2($scope, input_doc ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_start($scope, input.start);
	$input_doc($scope, input.doc);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
