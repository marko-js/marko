// tags/blue.marko
const $template$5 = "";
const $walks$5 = "";
function $setup$5($scope) {
	_return($scope, "blue");
}
var blue_default = /*@__PURE__*/ _template("__tests__/tags/blue.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$5));

// tags/green.marko
const $template$4 = "";
const $walks$4 = "";
function $setup$4($scope) {
	_return($scope, "green");
}
var green_default = /*@__PURE__*/ _template("__tests__/tags/green.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$4));

// tags/x.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = ($_) => {};
const $input_p__OR__input_q$1 = /*@__PURE__*/ _or_setup("__tests__/tags/x.marko/setup/input_p+input_q#0", 4, ($scope) => _return($scope, $scope.input_p + $scope.input_q));
const $input_p$1 = /*@__PURE__*/ _const("input_p", $input_p__OR__input_q$1);
const $input_q$1 = /*@__PURE__*/ _const("input_q", $input_p__OR__input_q$1);
const $input$2 = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_q$1($scope, input.q);
};
var x_default = /*@__PURE__*/ _template("__tests__/tags/x.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/y.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_p__OR__input_q = /*@__PURE__*/ _or_setup("__tests__/tags/y.marko/setup/input_p+input_q#0", 4, ($scope) => _return($scope, $scope.input_p + $scope.input_q));
const $input_p = /*@__PURE__*/ _const("input_p", $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const("input_q", $input_p__OR__input_q);
const $input$1 = ($scope, input) => {
	$input_p($scope, input.p);
	$input_q($scope, input.q);
};
var y_default = /*@__PURE__*/ _template("__tests__/tags/y.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b1c";
const $setup$1 = ($_) => {};
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $v$1);
const $v$1 = _var_resume("__tests__/tags/wrap.marko/var/v#0", /*@__PURE__*/ _const("v", ($scope) => _return($scope, $scope.v)));
const $input_a = ($scope, input_a) => $dynamicTag$1($scope, input_a ? x_default : y_default, ($_) => ({
	p: "k",
	q: "!"
}));
const $input = ($scope, input) => $input_a($scope, input.a);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b1c", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>+</button><!><p> </p><!><!><strong> </strong>${_w0}<small> </small><!><b> </b>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b1bD l1b%0&bD l0${_w0}&D l1bD l`)("b1c");
const $Row_content__text = /*@__PURE__*/ _const("text", ($scope) => _return($scope, $scope.text + "?"));
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__text($scope, $temp.text);
const $if_content__w = /*@__PURE__*/ _if_closure("#text/6", 0, ($scope) => _text($scope["#text/0"], $scope._.w));
const $if_content__setup = $if_content__w;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", 0, ($_) => $v);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/4", 0, ($_) => $w);
const $if = /*@__PURE__*/ _if("#text/6", "<em> </em>", "D ", $if_content__setup);
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag("#text/13", 0, ($_) => $color);
const $a__OR__v = /*@__PURE__*/ _or(18, ($scope) => _text($scope["#text/3"], $scope.v + $scope.a), 1, "#scopeOffset/2");
const $a__OR__r = /*@__PURE__*/ _or(21, ($scope) => _text($scope["#text/9"], $scope.r + $scope.a), 1, "#scopeOffset/8");
const $a__OR__n = /*@__PURE__*/ _or(23, ($scope) => _text($scope["#text/12"], $scope.n + $scope.a), 1, "#scopeOffset/11");
const $a__OR__color = /*@__PURE__*/ _or(25, ($scope) => _text($scope["#text/15"], $scope.color + $scope.a), 1, "#scopeOffset/14");
const $a = /*@__PURE__*/ _fill("__tests__/template.marko/fill/a#7", /*@__PURE__*/ _fill_let("a/16", ($scope) => {
	$input_a($scope["#childScope/10"], $scope.a);
	$dynamicTag($scope, $scope.a ? x_default : y_default, ($_) => ({
		p: "k",
		q: "!"
	}));
	$dynamicTag2($scope, $scope.a ? x_default : y_default, ($_) => ({
		p: $scope.a > 0,
		q: "!"
	}));
	$if($scope, $scope.a > 1 ? 0 : 1);
	$dynamicTag3($scope, $scope.a ? blue_default : green_default);
	$a__OR__v($scope);
	$a__OR__r($scope);
	$a__OR__n($scope);
	$a__OR__color($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#5", ($scope) => _on($scope["#button/0"], "click", function() {
	$a($scope, +$scope.a + 1);
}));
function $setup($scope) {
	_var($scope, "#childScope/7", $r);
	_var($scope, "#childScope/10", $n);
	$a($scope, 1);
	$setup__script($scope);
}
const $v = _var_resume("__tests__/template.marko/var/v#0", /*@__PURE__*/ _const("v", ($scope) => {
	$Row_content__text($scope["#childScope/7"], $scope.v);
	$a__OR__v($scope);
}));
const $w = _var_resume("__tests__/template.marko/var/w#1", /*@__PURE__*/ _const("w", $if_content__w));
const $r = _var_resume("__tests__/template.marko/var/r#2", /*@__PURE__*/ _const("r", $a__OR__r));
const $n = _var_resume("__tests__/template.marko/var/n#3", /*@__PURE__*/ _const("n", $a__OR__n));
const $color = _var_resume("__tests__/template.marko/var/color#4", /*@__PURE__*/ _const("color", $a__OR__color));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
