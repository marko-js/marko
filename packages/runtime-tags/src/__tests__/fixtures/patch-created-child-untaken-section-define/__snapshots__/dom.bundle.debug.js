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
const $Row_content__walks = " D%c%c%l";
const $Row_content__template = "<button class=x><!> <!> <!></button>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><!>`)($Row_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%c`)($Row_content__walks);
const $Row_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child.marko/subscribe/input_label#2", "input_label/8", ($scope) => _text($scope["#text/3"], $scope._.input_label));
const $Row_content__setup__script = _script("__tests__/tags/child.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope._, +$scope._.n + 1);
}));
const $Row_content__setup = ($scope) => {
	$Row_content__input_label($scope);
	$Row_content__n($scope);
	$Row_content__setup__script($scope);
};
const $Row_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child.marko/subscribe/n#3", "n/9", ($scope) => _text($scope["#text/2"], $scope._.n));
const $Row_content__v = ($scope, v) => _text($scope["#text/1"], v);
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__v($scope, $temp.v);
const $n__closure = /*@__PURE__*/ _closure($Row_content__n);
const $n = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/n#4", /*@__PURE__*/ _fill_let("n/7", $n__closure));
const $input_start = $n;
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Row_content__setup($scope["#childScope/0"]);
}
const $input_label__closure = /*@__PURE__*/ _closure($Row_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$Row_content__v($scope["#childScope/0"], $scope.input_label);
	$input_label__closure($scope);
});
const $if = /*@__PURE__*/ _if("#text/1", "<section><p>document</p></section>");
const $input_doc = ($scope, input_doc) => $if($scope, input_doc ? 0 : 1);
const $input = ($scope, input) => {
	$input_start($scope, input.start);
	$input_label($scope, input.label);
	$input_doc($scope, input.doc);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
