// template.marko
const $template = "<div></div>";
const $walks = " b";
const $setup = ($_) => {};
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#1", /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => $input_start$1($scope["#childScope/0"], $scope._.input_start)));
const $if_content__setup = ($scope) => {
	$if_content__input_start._($scope);
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#2", /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if = /*@__PURE__*/ _if("#div/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_start($scope, input.start);
	$input_label($scope, input.label);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);

// tags/kid.marko
const $template$1 = "<p><!>:<!>:<!></p><button class=k>k</button>";
const $walks$1 = "D%c%c%l b";
const $k = /*@__PURE__*/ _fill("__tests__/tags/kid.marko/fill/k#1", /*@__PURE__*/ _fill_let("k/8", ($scope) => _text($scope["#text/0"], $scope.k)));
const $doubled = ($scope, doubled) => _text($scope["#text/1"], doubled);
const $input_v = ($scope, input_v) => {
	$k($scope, input_v.toFixed(1));
	$doubled($scope, input_v.toFixed(2));
};
const $input_label$1 = ($scope, input_label) => _text($scope["#text/2"], input_label);
const $setup__script$1 = _script("__tests__/tags/kid.marko/effect#0", ($scope) => _on($scope["#button/3"], "click", function() {
	$k($scope, $scope.k + "!");
}));
const $setup$1 = $setup__script$1;
const $input$1 = ($scope, input) => {
	$input_v($scope, input.v);
	$input_label$1($scope, input.label);
};
var kid_default = /*@__PURE__*/ _template("__tests__/tags/kid.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/holder.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=inc>inc</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $n = /*@__PURE__*/ _fill("__tests__/tags/holder.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/6", ($scope) => $input_v($scope["#childScope/0"], $scope.n)));
const $input_start = $n;
const $setup__script = _script("__tests__/tags/holder.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => {
	$input_start($scope, input.start);
	$input_label($scope, input.label);
};
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, $walks, $setup, $input);
