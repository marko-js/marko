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

// tags/editor.marko
const $template$1 = "<!><!><output> </output>";
const $walks$1 = "b1bD l";
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $v$1);
const $a__OR__v$1 = /*@__PURE__*/ _or(5, ($scope) => _return_change($scope, $scope.v === $scope.a + "!" && $valueChange($scope)), 1, "#scopeOffset/1");
const $a$1 = /*@__PURE__*/ _fill("__tests__/tags/editor.marko/fill/a#2", /*@__PURE__*/ _fill_let("a/3", ($scope) => {
	_return($scope, $scope.a);
	_text($scope["#text/2"], $scope.a);
	$dynamicTag$1($scope, $scope.a ? x_default : y_default, ($_) => ({
		p: $scope.a,
		q: "!"
	}));
	$a__OR__v$1($scope);
}));
function $setup$1($scope) {
	$a$1($scope, 1);
}
const $v$1 = _var_resume("__tests__/tags/editor.marko/var/v#1", /*@__PURE__*/ _const("v", $a__OR__v$1));
const $valueChange = ($scope) => (n) => {
	$a$1($scope, n);
};
_resumed["__tests__/tags/editor.marko/fn/$valueChange#0"] = $valueChange;
var editor_default = /*@__PURE__*/ _template("__tests__/tags/editor.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>+</button><!><p> </p>${_w0}<button class=set>set</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b1b D l0${_w0}& b`)($walks$1);
const attrs = (v, a) => ({ title: v + a });
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", 0, ($_) => $v);
const $a__OR__v__script = _script("__tests__/template.marko/effect/a+v#3", ($scope) => _attrs_script($scope, "#p/3"));
const $a__OR__v = /*@__PURE__*/ _or(13, ($scope) => {
	_attrs($scope, "#p/3", attrs($scope.v, $scope.a));
	$a__OR__v__script($scope);
}, 1, "#scopeOffset/2");
const $a = /*@__PURE__*/ _fill("__tests__/template.marko/fill/a#4", /*@__PURE__*/ _fill_let("a/11", ($scope) => {
	$dynamicTag($scope, $scope.a ? x_default : y_default, ($_) => ({
		p: $scope.a,
		q: "!"
	}));
	$a__OR__v($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$a($scope, +$scope.a + 1);
	});
	_on($scope["#button/7"], "click", function() {
		_var_change($scope["#childScope/5"], +$scope.n + 1, "n");
	});
});
function $setup($scope) {
	$setup$1($scope["#childScope/5"]);
	_var($scope, "#childScope/5", $n);
	$a($scope, 1);
	$setup__script($scope);
}
const $v = _var_resume("__tests__/template.marko/var/v#0", /*@__PURE__*/ _const("v", $a__OR__v));
const $input_show = ($scope, input_show) => _text($scope["#text/4"], input_show);
const $n = _var_resume("__tests__/template.marko/var/n#1", /*@__PURE__*/ _const("n"));
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
