// tags/object.marko
const $template$5 = "";
const $walks$5 = "";
const $setup$5 = ($_) => {};
const $input_p__OR__input_q$2 = /*@__PURE__*/ _or_setup("__tests__/tags/object.marko/setup/input_p+input_q#0", 4, ($scope) => _return($scope, {
	total: $scope.input_p + $scope.input_q,
	first: $scope.input_p,
	second: $scope.input_q
}));
const $input_p$2 = /*@__PURE__*/ _const("input_p", $input_p__OR__input_q$2);
const $input_q$2 = /*@__PURE__*/ _const("input_q", $input_p__OR__input_q$2);
const $input$4 = ($scope, input) => {
	$input_p$2($scope, input.p);
	$input_q$2($scope, input.q);
};
var object_default = /*@__PURE__*/ _template("__tests__/tags/object.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$4));

// tags/x.marko
const $template$4 = "";
const $walks$4 = "";
const $setup$4 = ($_) => {};
const $input_p__OR__input_q$1 = /*@__PURE__*/ _or_setup("__tests__/tags/x.marko/setup/input_p+input_q#0", 4, ($scope) => _return($scope, $scope.input_p + $scope.input_q));
const $input_p$1 = /*@__PURE__*/ _const("input_p", $input_p__OR__input_q$1);
const $input_q$1 = /*@__PURE__*/ _const("input_q", $input_p__OR__input_q$1);
const $input$3 = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_q$1($scope, input.q);
};
var x_default = /*@__PURE__*/ _template("__tests__/tags/x.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$3));

// tags/y.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = ($_) => {};
const $input_p__OR__input_q = /*@__PURE__*/ _or_setup("__tests__/tags/y.marko/setup/input_p+input_q#0", 4, ($scope) => _return($scope, $scope.input_p + $scope.input_q));
const $input_p = /*@__PURE__*/ _const("input_p", $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const("input_q", $input_p__OR__input_q);
const $input$2 = ($scope, input) => {
	$input_p($scope, input.p);
	$input_q($scope, input.q);
};
var y_default = /*@__PURE__*/ _template("__tests__/tags/y.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/use.marko
const $template$2 = "<!><!><p> </p><em> </em><!><b> </b><i> </i><strong> </strong>";
const $walks$2 = "b1bD lD l1bD lD 0&lD l";
const $Row_content__text = /*@__PURE__*/ _const("text", ($scope) => _return($scope, $scope.text + "?"));
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__text($scope, $temp.text);
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $v$1);
const $input_a__OR__w = /*@__PURE__*/ _or_setup("__tests__/tags/use.marko/setup/input_a+w#5", 17, ($scope) => _text($scope["#text/3"], $scope.w + $scope.input_a), 1, "#scopeOffset/1");
const $w = /*@__PURE__*/ _const("w", $input_a__OR__w);
const $input_a__OR__v$1 = /*@__PURE__*/ _or_setup("__tests__/tags/use.marko/setup/input_a+v#4", 15, ($scope) => _text($scope["#text/2"], $scope.v + $scope.input_a), 1, "#scopeOffset/1");
const $v$1 = _var_resume("__tests__/tags/use.marko/var/v#0", /*@__PURE__*/ _const("v", ($scope) => {
	$Row_content__text($scope["#childScope/8"], $scope.v);
	$w($scope, $scope.v + "?");
	$input_a__OR__v$1($scope);
}));
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/4", 0, ($_) => $pattern2);
const $input_a__OR__total = /*@__PURE__*/ _or_setup("__tests__/tags/use.marko/setup/input_a+total#6", 20, ($scope) => _text($scope["#text/6"], $scope.total + $scope.input_a), 1, "#scopeOffset/5");
const $input_a__OR__r = /*@__PURE__*/ _or_setup("__tests__/tags/use.marko/setup/input_a+r#8", 25, ($scope) => _text($scope["#text/10"], $scope.r + $scope.input_a), 1, "#scopeOffset/9");
const $input_a$1 = /*@__PURE__*/ _const("input_a", ($scope) => {
	$dynamicTag$1($scope, $scope.input_a ? x_default : y_default, ($_) => ({
		p: $scope.input_a,
		q: "!"
	}));
	$dynamicTag2($scope, $scope.input_a ? object_default : object_default, ($_) => ({
		p: $scope.input_a,
		q: "!"
	}));
	$input_a__OR__v$1($scope);
	$input_a__OR__w($scope);
	$input_a__OR__total($scope);
	$input_a__OR__r($scope);
});
const $pattern2 = _var_resume("__tests__/tags/use.marko/var/$pattern#1", ($scope, $pattern) => {
	$total($scope, $pattern.total);
	$first($scope, $pattern.first);
	$second($scope, $pattern.second);
});
const $total = /*@__PURE__*/ _const("total", $input_a__OR__total);
const $first__OR__second = /*@__PURE__*/ _or_setup("__tests__/tags/use.marko/setup/first+second#7", 23, ($scope) => _text($scope["#text/7"], $scope.first + $scope.second), 1, "#scopeOffset/5");
const $first = /*@__PURE__*/ _const("first", $first__OR__second);
const $second = /*@__PURE__*/ _const("second", $first__OR__second);
const $r$1 = _var_resume("__tests__/tags/use.marko/var/r#2", /*@__PURE__*/ _const("r", $input_a__OR__r));
const $input$1 = ($scope, input) => $input_a$1($scope, input.a);
function $setup$2($scope) {
	_var($scope, "#childScope/8", $r$1);
}
var use_default = /*@__PURE__*/ _template("__tests__/tags/use.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b1c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $v);
const $m = /*@__PURE__*/ _const("m", ($scope) => _return($scope, $scope.m));
const $input_a__OR__v = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_a+v#1", 6, ($scope) => $m($scope, $scope.v + $scope.input_a), 1, "#scopeOffset/1");
const $v = _var_resume("__tests__/tags/wrap.marko/var/v#0", /*@__PURE__*/ _const("v", $input_a__OR__v));
const $input_a = /*@__PURE__*/ _const("input_a", ($scope) => {
	$dynamicTag($scope, $scope.input_a ? x_default : y_default, ($_) => ({
		p: $scope.input_a,
		q: "!"
	}));
	$input_a__OR__v($scope);
});
const $input = ($scope, input) => $input_a($scope, input.a);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b1c", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button>+</button>${_w0}${_w1}<p> </p>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&0${_w1}&D l`)($walks$2, "b1c");
const $a__OR__r = /*@__PURE__*/ _or(7, ($scope) => _text($scope["#text/4"], $scope.r + $scope.a), 1, "#scopeOffset/3");
const $a = /*@__PURE__*/ _fill("__tests__/template.marko/fill/a#2", /*@__PURE__*/ _fill_let("a/5", ($scope) => {
	$input_a$1($scope["#childScope/1"], $scope.a);
	$input_a($scope["#childScope/2"], $scope.a);
	$a__OR__r($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$a($scope, +$scope.a + 1);
}));
function $setup($scope) {
	$setup$2($scope["#childScope/1"]);
	_var($scope, "#childScope/2", $r);
	$a($scope, 1);
	$setup__script($scope);
}
const $r = _var_resume("__tests__/template.marko/var/r#0", /*@__PURE__*/ _const("r", $a__OR__r));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
