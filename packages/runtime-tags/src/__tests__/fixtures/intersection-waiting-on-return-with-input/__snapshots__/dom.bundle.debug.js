// tags/child.marko
const $template$4 = "";
const $walks$4 = "";
const $setup$4 = ($_) => {};
const $input_p__OR__input_q = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $scope.input_p + $scope.input_q));
const $input_p$2 = /*@__PURE__*/ _const("input_p", $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const("input_q", $input_p__OR__input_q);
const $input$3 = ($scope, input) => {
	$input_p$2($scope, input.p);
	$input_q($scope, input.q);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$3));

// tags/sync.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = ($_) => {};
const $input_p__OR__double = ($scope) => _return($scope, $scope.input_p + $scope.input_p * 2);
const $input_p$1 = /*@__PURE__*/ _const("input_p", $input_p__OR__double);
const $input$2 = ($scope, input) => $input_p$1($scope, input.p);
var sync_default = /*@__PURE__*/ _template("__tests__/tags/sync.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/wrap.marko
const $template$2 = "";
const $walks$2 = /*@__PURE__*/ ((_w0) => `0${_w0}&`)("");
const $v$1 = _var_resume("__tests__/tags/wrap.marko/var/v#0", /*@__PURE__*/ _const("v", ($scope) => _return($scope, $scope.v)));
const $input_p = ($scope, input_p) => $input_p$2($scope["#childScope/0"], input_p);
function $setup$2($scope) {
	$input_q($scope["#childScope/0"], "!");
	_var($scope, "#childScope/0", $v$1);
}
const $input$1 = ($scope, input) => $input_p($scope, input.p);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, $walks$2, /*@__PURE__*/ _debug_return_setup($setup$2), $input$1);

// tags/local.marko
const $template$1 = "<s> </s>";
const $walks$1 = "0&D l";
const $Double_content__input_a = /*@__PURE__*/ _closure_get("input_a/8", ($scope) => _return($scope, $scope._.input_a * 2), 0, "__tests__/tags/local.marko/subscribe/input_a#2");
const $Double_content__setup$1 = $Double_content__input_a;
const $input_a__OR__value = /*@__PURE__*/ _or(7, ($scope) => _text($scope["#text/2"], $scope.value + $scope.input_a), 1, "#scopeOffset/1");
const $value = _var_resume("__tests__/tags/local.marko/var/value#0", /*@__PURE__*/ _const("value", $input_a__OR__value));
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Double_content__setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $value);
}
const $input_a__closure = /*@__PURE__*/ _closure($Double_content__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", ($scope) => {
	$input_a__OR__value($scope);
	$input_a__closure($scope);
});
const $input = ($scope, input) => $input_a($scope, input.a);
var local_default = /*@__PURE__*/ _template("__tests__/tags/local.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `<button>+</button>${_w0}<p> </p>${_w1}<em> </em><!><strong> </strong><b> </b>${_w2}<u> </u>${_w3}<small> </small>${_w4}`)("", "", "", $template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => ` 0${_w0}&bD 0${_w1}&lD l%0&bD 0&lD 0${_w2}&lD 0${_w3}&lD l/${_w4}&`)("", "", "", $walks$2, $walks$1);
const $Row_content__text = /*@__PURE__*/ _const("text", ($scope) => _return($scope, $scope.text + "?"));
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__text($scope, $temp.text);
const $if_content__w = /*@__PURE__*/ _if_closure("#text/7", 0, ($scope) => _text($scope["#text/0"], $scope._.w));
const $if_content__setup = $if_content__w;
const $Double_content__t = /*@__PURE__*/ _const("t", ($scope) => _return($scope, $scope.t));
const $Double_content__a = /*@__PURE__*/ _closure_get("a/33", ($scope) => $Double_content__t($scope, $scope._.a * 2), 0, "__tests__/template.marko/subscribe/a#8");
const $Double_content__setup = $Double_content__a;
const $if = /*@__PURE__*/ _if("#text/7", "<i> </i>", "D ", $if_content__setup);
const $a__OR__v = /*@__PURE__*/ _or(23, ($scope) => _text($scope["#text/3"], $scope.v + $scope.a), 1, "#scopeOffset/2");
const $a__OR__w = /*@__PURE__*/ _or(25, ($scope) => _text($scope["#text/6"], $scope.w + $scope.a), 1, "#scopeOffset/5");
const $a__OR__r = /*@__PURE__*/ _or(27, ($scope) => _text($scope["#text/10"], $scope.r + $scope.a), 1, "#scopeOffset/9");
const $a__OR__d = /*@__PURE__*/ _or(29, ($scope) => _text($scope["#text/13"], $scope.d + $scope.a), 1, "#scopeOffset/12");
const $a__OR__s = ($scope) => _text($scope["#text/16"], $scope.s + $scope.a);
const $a__OR__n = /*@__PURE__*/ _or(32, ($scope) => _text($scope["#text/19"], $scope.n + $scope.a), 1, "#scopeOffset/18");
const $a__closure = /*@__PURE__*/ _closure($Double_content__a);
const $a = /*@__PURE__*/ _let("a/21", ($scope) => {
	$input_p$2($scope["#childScope/1"], $scope.a);
	$input_p$2($scope["#childScope/4"], $scope.a > 0);
	$input_p$1($scope["#childScope/14"], $scope.a);
	$input_p($scope["#childScope/17"], $scope.a);
	$input_a($scope["#childScope/20"], $scope.a);
	$if($scope, $scope.a > 1 ? 0 : 1);
	$a__OR__v($scope);
	$a__OR__w($scope);
	$a__OR__r($scope);
	$a__OR__d($scope);
	$a__OR__s($scope);
	$a__OR__n($scope);
	$a__closure($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#6", ($scope) => _on($scope["#button/0"], "click", function() {
	$a($scope, +$scope.a + 1);
}));
function $setup($scope) {
	$input_q($scope["#childScope/1"], "!");
	$input_q($scope["#childScope/4"], "!");
	$scope["#childScope/11"]._ = $scope;
	$Double_content__setup($scope["#childScope/11"]);
	$setup$2($scope["#childScope/17"]);
	$setup$1($scope["#childScope/20"]);
	_var($scope, "#childScope/1", $v);
	_var($scope, "#childScope/4", $w);
	_var($scope, "#childScope/8", $r);
	_var($scope, "#childScope/11", $d);
	_var($scope, "#childScope/14", $s);
	_var($scope, "#childScope/17", $n);
	$a($scope, 1);
	$setup__script($scope);
}
const $v = _var_resume("__tests__/template.marko/var/v#0", /*@__PURE__*/ _const("v", ($scope) => {
	$Row_content__text($scope["#childScope/8"], $scope.v);
	$a__OR__v($scope);
}));
const $w = _var_resume("__tests__/template.marko/var/w#1", /*@__PURE__*/ _const("w", ($scope) => {
	$a__OR__w($scope);
	$if_content__w($scope);
}));
const $r = _var_resume("__tests__/template.marko/var/r#2", /*@__PURE__*/ _const("r", $a__OR__r));
const $d = _var_resume("__tests__/template.marko/var/d#3", /*@__PURE__*/ _const("d", $a__OR__d));
const $s = _var_resume("__tests__/template.marko/var/s#4", /*@__PURE__*/ _const("s"));
const $n = _var_resume("__tests__/template.marko/var/n#5", /*@__PURE__*/ _const("n", $a__OR__n));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
