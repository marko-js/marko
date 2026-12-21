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

// tags/child.marko
const $A_content__walks = "b%c";
const $A_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=s> </button>`)($A_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& D l`)($A_content__walks);
const $if_content__g = /*@__PURE__*/ _const("g");
const $if_content__rest__OR__n = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/rest+n#9", 2, ($scope) => $if_content__g($scope, $g($scope)));
const $if_content__rest = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__rest__OR__n);
const $if_content__setup__script = _script("__tests__/tags/child.marko/effect#4", ($scope) => _on($scope["#button/0"], "click", function() {
	$A_content__n($scope._, +$scope._.n + 1);
	console.log($scope.g(), $scope._.calc());
}));
const $if_content__setup = ($scope) => {
	$if_content__rest._($scope);
	$if_content__n._($scope);
	$if_content__setup__script($scope);
};
const $if_content__n = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/n#8", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_text($scope["#text/1"], $scope._.n);
	$if_content__rest__OR__n($scope);
}));
const $A_content__n = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/n#6", /*@__PURE__*/ _fill_let("n/5", $if_content__n));
const $A_content__if = /*@__PURE__*/ _if("#text/0", "<button class=a> </button>", " D ", $if_content__setup);
const $A_content__setup = ($scope) => {
	$A_content__n($scope, 0);
	$A_content__if($scope, true ? 0 : 1);
};
const $A_content__tag_input_calc = /*@__PURE__*/ _const("calc");
const $A_content__tag_input_$rest = /*@__PURE__*/ _const("rest", $if_content__rest);
const $A_content__$params = ($scope, $params2) => $A_content__$temp($scope, $params2[0]);
const $A_content__$temp = ($scope, $temp) => {
	$A_content__tag_input_$rest($scope, (({ calc, ...rest }) => rest)($temp));
	$A_content__tag_input_calc($scope, $temp.calc);
};
const $s = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/s#5", /*@__PURE__*/ _fill_let("s/6", ($scope) => {
	$A_content__tag_input_calc($scope["#childScope/0"], $calc($scope));
	_text($scope["#text/2"], $scope.s);
}));
const $setup__script = _script("__tests__/tags/child.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	$s($scope, +$scope.s + 1);
}));
function $setup($scope) {
	$A_content__setup($scope["#childScope/0"]);
	$s($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $A_content__tag_input_$rest($scope["#childScope/0"], { label: input_label });
const $input = ($scope, input) => $input_label($scope, input.label);
const $g = ($scope) => () => $scope._.n + JSON.stringify($scope._.rest);
const $calc = ($scope) => function() {
	return $scope.s;
};
_resumed["__tests__/tags/child.marko/fn/$g#0"] = $g;
_resumed["__tests__/tags/child.marko/fn/$calc#1"] = $calc;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
