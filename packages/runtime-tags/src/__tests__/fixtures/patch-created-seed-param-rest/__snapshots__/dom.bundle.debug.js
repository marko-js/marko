// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:4/setup");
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
const $template = "<!><!><button class=pick> </button>";
const $walks = "b%0&b D l";
const $Pick_content__$temp2_calc = /*@__PURE__*/ _const("$temp2_calc", ($scope) => _return($scope, $scope.$temp2_calc));
const $Pick_content__$params = ($scope, $params3) => $Pick_content__$temp($scope, $params3[0]);
const $Pick_content__$temp = ($scope, $temp2) => $Pick_content__$temp2_calc($scope, $temp2.calc);
const $for_content__sum = /*@__PURE__*/ _const("sum");
const $for_content__a__OR__$temp_b__OR__n = /*@__PURE__*/ _or(7, ($scope) => $for_content__sum($scope, $sum($scope)), "__tests__/tags/child.marko_1_a#4_$temp_b#5_n#6/setup", 2);
const $for_content__n = /*@__PURE__*/ _fill_let("__tests__/tags/child.marko_1_n#6/fill", "n/6", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	$for_content__a__OR__$temp_b__OR__n($scope);
});
const $for_content__setup__script = _script("__tests__/tags/child.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__n($scope, +$scope.n + 1);
	console.log($scope.sum());
}));
const $for_content__setup = ($scope) => {
	$for_content__n($scope, 0);
	$for_content__setup__script($scope);
};
const $for_content__a = /*@__PURE__*/ _const("a", $for_content__a__OR__$temp_b__OR__n);
const $for_content__$temp_b = /*@__PURE__*/ _const("$temp_b", $for_content__a__OR__$temp_b__OR__n);
const $for_content__$params = ($scope, $temp) => {
	$for_content__a($scope, $temp.a);
	$for_content__$temp_b($scope, $temp.b);
};
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=row> </button>", " D ", $for_content__setup, $for_content__$params);
const $s = /*@__PURE__*/ _fill_let("__tests__/tags/child.marko_0_s#8/fill", "s/8", ($scope) => $Pick_content__$temp2_calc($scope["#childScope/1"], $calc($scope)));
const $setup__script = _script("__tests__/tags/child.marko_0", ($scope) => _on($scope["#button/3"], "click", function() {
	$s($scope, +$scope.s + 1);
	console.log($scope.v());
}));
function $setup($scope) {
	_var($scope, "#childScope/1", $v);
	$for($scope, [[{
		a: 1,
		b: 2
	}]]);
	$s($scope, 0);
	$setup__script($scope);
}
const $v = _var_resume("__tests__/tags/child.marko_0_v#9/var", /*@__PURE__*/ _const("v"));
const $input_label = ($scope, input_label) => _text($scope["#text/4"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
const $sum = ($scope) => () => $scope.a + $scope.$temp_b + $scope.n;
const $calc = ($scope) => function() {
	return $scope.s + typeof $scope.v;
};
_resumed["__tests__/tags/child.marko_1/sum"] = $sum;
_resumed["__tests__/tags/child.marko_0/calc"] = $calc;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
