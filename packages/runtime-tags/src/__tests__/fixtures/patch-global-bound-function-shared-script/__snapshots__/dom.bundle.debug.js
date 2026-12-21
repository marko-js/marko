// tags/kid.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $read2__script = _script_patch(_filled_id("__tests__/tags/kid.marko/effect/read#2 read"), ($scope) => console.log("through function", $scope.read()));
const $read2 = /*@__PURE__*/ _const("read", $read2__script);
const $input_k__$global_theme__script = _fill_global_resume("__tests__/tags/kid.marko/effect/input_k#1", _script_patch(_filled_id("__tests__/tags/kid.marko/effect/input_k#1 input_k"), ($scope) => console.log("direct", $scope.input_k, _debug_global_read($scope.$global, "theme"))), "theme");
const $input_k__$global_theme = /*@__PURE__*/ _fill_global("__tests__/tags/kid.marko/global/$global_theme#3", /*@__PURE__*/ _global_or(3, ($scope) => {
	$read2($scope, $read($scope));
	$input_k__$global_theme__script($scope);
}), "theme");
const $input_k$1 = /*@__PURE__*/ _const("input_k", $input_k__$global_theme);
const $input$1 = ($scope, input) => $input_k$1($scope, input.k);
const $read = _bind_global(_filled_id("__tests__/tags/kid.marko/fn/$read#0 input_k"), ($scope) => () => $scope.input_k + _debug_global_read($scope.$global, "theme"), "theme");
var kid_default = /*@__PURE__*/ _template("__tests__/tags/kid.marko", "", "", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}<!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => ` D /${_w0}&l%c`)("");
const $if_content__n = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $input_k$1($scope["#childScope/0"], $scope._.n));
const $if_content__setup = $if_content__n;
const $if = /*@__PURE__*/ _if("#text/3", "", /*@__PURE__*/ ((_w0) => `/${_w0}&`)(""), $if_content__setup);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/7", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	$if($scope, $scope.n > 1 ? 0 : 1);
	$if_content__n($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_k = ($scope, input_k) => $input_k$1($scope["#childScope/2"], input_k);
const $input = ($scope, input) => $input_k($scope, input.k);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
