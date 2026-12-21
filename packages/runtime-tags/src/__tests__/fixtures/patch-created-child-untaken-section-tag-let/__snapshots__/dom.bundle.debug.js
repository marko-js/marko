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

// tags/doc-shell.marko
const $template$1 = "<section><p>document</p></section>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var doc_shell_default = /*@__PURE__*/ _template("__tests__/tags/doc-shell.marko", $template$1, "b");

// tags/child.marko
const $template = "<button class=x><!> <!></button><p class=total> </p><!><!>";
const $walks = " D%c%lD l%c";
const $input_label_length__OR__count = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_label_length+count#2", 12, ($scope) => _text($scope["#text/3"], $scope.count + $scope.input_label_length));
const $count = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/11", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$input_label_length__OR__count($scope);
}));
const $input_start = $count;
const $input_label_length = /*@__PURE__*/ _const("input_label_length", $input_label_length__OR__count);
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
const $setup = $setup__script;
const $input_label = ($scope, input_label) => {
	_text($scope["#text/2"], input_label);
	$input_label_length($scope, input_label?.length);
};
const $if = /*@__PURE__*/ _if("#text/4", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b"));
const $input_doc = ($scope, input_doc) => $if($scope, input_doc ? 0 : 1);
const $input = ($scope, input) => {
	$input_start($scope, input.start);
	$input_label($scope, input.label);
	$input_doc($scope, input.doc);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
