// tags/x.marko
const $template$1 = "";
const $walks$1 = "";
const $input_p__OR__input_q$1 = /*@__PURE__*/ _or_setup("c0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p$1 = /*@__PURE__*/ _const(2, $input_p__OR__input_q$1);
const $input_q$1 = /*@__PURE__*/ _const(3, $input_p__OR__input_q$1);
const $input$1 = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_q$1($scope, input.q);
};
var x_default = /*@__PURE__*/ _template("c", "", "", 0, $input$1);

// tags/y.marko
const $template = "";
const $walks = "";
const $input_p__OR__input_q = /*@__PURE__*/ _or_setup("d0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p = /*@__PURE__*/ _const(2, $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const(3, $input_p__OR__input_q);
const $input = ($scope, input) => {
	$input_p($scope, input.p);
	$input_q($scope, input.q);
};
var y_default = /*@__PURE__*/ _template("d", "", "", 0, $input);

// tags/editor.marko
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag(0, 0, ($_) => $v$1);
const $a__OR__v$1 = /*@__PURE__*/ _or(5, ($scope) => _return_change($scope, $scope.e === $scope.d + "!" && $valueChange($scope)), 1, 1);
const $a$1 = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(3, ($scope) => {
	_return($scope, $scope.d);
	_text($scope.c, $scope.d);
	$dynamicTag$1($scope, $scope.d ? x_default : y_default, ($_) => ({
		p: $scope.d,
		q: "!"
	}));
	$a__OR__v$1($scope);
}));
const $v$1 = _var_resume("b1", /*@__PURE__*/ _const(4, $a__OR__v$1));
const $valueChange = ($scope) => (n) => {
	$a$1($scope, n);
};
_resumed.b0 = $valueChange;

// template.marko
const attrs = (v, a) => ({ title: v + a });
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1, 0, ($_) => $v);
const $a__OR__v__script = _script("a3", ($scope) => _attrs_script($scope, "d"));
const $a__OR__v = /*@__PURE__*/ _or(13, ($scope) => {
	_attrs($scope, "d", attrs($scope.m, $scope.l));
	$a__OR__v__script($scope);
}, 1, 2);
const $a = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(11, ($scope) => {
	$dynamicTag($scope, $scope.l ? x_default : y_default, ($_) => ({
		p: $scope.l,
		q: "!"
	}));
	$a__OR__v($scope);
}));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$a($scope, +$scope.l + 1);
	});
	_on($scope.h, "click", function() {
		_var_change($scope.f, +$scope.o + 1);
	});
});
const $v = _var_resume("a0", /*@__PURE__*/ _const(12, $a__OR__v));
const $n = _var_resume("a1", /*@__PURE__*/ _const(14));
