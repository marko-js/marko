// tags/child.marko
const $template$1 = "<!><!><!><button class=t>t</button>";
const $walks$1 = "b%b%b b";
const $if_content2__input_a__script = _script_patch("__tests__/tags/child.marko_2_input_a#0:6 ^input_a", ($scope) => _debug_el_read($scope["#div/0"]).textContent = "s:" + $scope._.input_a);
const $if_content2__input_a = /*@__PURE__*/ _if_closure("#text/1", 0, $if_content2__input_a__script, "__tests__/tags/child.marko_2_input_a#0:6/setup");
const $if_content2__setup = $if_content2__input_a;
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_a + $scope._.input_b), "__tests__/tags/child.marko_1_input_a#0:6_input_b#0:7/setup");
const $if_content__input_a = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_a__OR__input_b, "__tests__/tags/child.marko_1_input_a#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_a._($scope);
	$if_content__input_b._($scope);
};
const $if_content__input_b = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_a__OR__input_b, "__tests__/tags/child.marko_1_input_b#0:7/setup");
const $if2 = /*@__PURE__*/ _if("#text/1", "<div></div>", " ", $if_content2__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/tags/child.marko_0_open#8/fill", "open/8", ($scope) => $if2($scope, $scope.open ? 0 : 1));
const $setup__script$1 = _script("__tests__/tags/child.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script$1($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_show($scope, input.show);
	$input_a$1($scope, input.a);
	$input_b($scope, input.b);
};
const $input_a$1 = /*@__PURE__*/ _const("input_a", ($scope) => {
	$if_content__input_a($scope);
	$if_content2__input_a($scope);
});
const $input_b = /*@__PURE__*/ _const("input_b", $if_content__input_b);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=n>+</button><button class=s>s</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b b`)($walks$1);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#6/fill", "n/6", ($scope) => $input_b($scope["#childScope/0"], $scope.n));
const $s = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_s#7/fill", "s/7", ($scope) => $input_show($scope["#childScope/0"], $scope.s));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$n($scope, $scope.n + "k");
	});
	_on($scope["#button/2"], "click", function() {
		$s($scope, !$scope.s);
	});
});
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$n($scope, "k");
	$s($scope, true);
	$setup__script($scope);
}
const $input_a = ($scope, input_a) => $input_a$1($scope["#childScope/0"], input_a);
const $input = ($scope, input) => $input_a($scope, input.a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
