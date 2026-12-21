// tags/object.marko
const $template$2 = "";
const $walks$2 = "";
const $input_p__OR__input_q$2 = /*@__PURE__*/ _or_setup("b0", 4, ($scope) => _return($scope, {
	total: $scope.c + $scope.d,
	first: $scope.c,
	second: $scope.d
}));
const $input_p$2 = /*@__PURE__*/ _const(2, $input_p__OR__input_q$2);
const $input_q$2 = /*@__PURE__*/ _const(3, $input_p__OR__input_q$2);
const $input$2 = ($scope, input) => {
	$input_p$2($scope, input.p);
	$input_q$2($scope, input.q);
};
var object_default = /*@__PURE__*/ _template("b", "", "", 0, $input$2);

// tags/x.marko
const $template$1 = "";
const $walks$1 = "";
const $input_p__OR__input_q$1 = /*@__PURE__*/ _or_setup("e0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p$1 = /*@__PURE__*/ _const(2, $input_p__OR__input_q$1);
const $input_q$1 = /*@__PURE__*/ _const(3, $input_p__OR__input_q$1);
const $input$1 = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_q$1($scope, input.q);
};
var x_default = /*@__PURE__*/ _template("e", "", "", 0, $input$1);

// tags/y.marko
const $template = "";
const $walks = "";
const $input_p__OR__input_q = /*@__PURE__*/ _or_setup("f0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p = /*@__PURE__*/ _const(2, $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const(3, $input_p__OR__input_q);
const $input = ($scope, input) => {
	$input_p($scope, input.p);
	$input_q($scope, input.q);
};
var y_default = /*@__PURE__*/ _template("f", "", "", 0, $input);

// tags/use.marko
const $Row_content__text = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c + "?"));
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag(0, 0, ($_) => $v$1);
const $input_a__OR__w = /*@__PURE__*/ _or_setup("c5", 17, ($scope) => _text($scope.d, $scope.q + $scope.n), 1, 1);
const $w = /*@__PURE__*/ _const(16, $input_a__OR__w);
const $input_a__OR__v$1 = /*@__PURE__*/ _or_setup("c4", 15, ($scope) => _text($scope.c, $scope.o + $scope.n), 1, 1);
const $v$1 = _var_resume("c0", /*@__PURE__*/ _const(14, ($scope) => {
	$Row_content__text($scope.i, $scope.o);
	$w($scope, $scope.o + "?");
	$input_a__OR__v$1($scope);
}));
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag(4, 0, ($_) => $pattern2);
const $input_a__OR__total = /*@__PURE__*/ _or_setup("c6", 20, ($scope) => _text($scope.g, $scope.t + $scope.n), 1, 5);
const $input_a__OR__r = /*@__PURE__*/ _or_setup("c8", 25, ($scope) => _text($scope.k, $scope.y + $scope.n), 1, 9);
const $input_a$1 = /*@__PURE__*/ _const(13, ($scope) => {
	$dynamicTag$1($scope, $scope.n ? x_default : y_default, ($_) => ({
		p: $scope.n,
		q: "!"
	}));
	$dynamicTag2($scope, $scope.n ? object_default : object_default, ($_) => ({
		p: $scope.n,
		q: "!"
	}));
	$input_a__OR__v$1($scope);
	$input_a__OR__w($scope);
	$input_a__OR__total($scope);
	$input_a__OR__r($scope);
});
const $pattern2 = _var_resume("c1", ($scope, $pattern) => {
	$total($scope, $pattern.total);
	$first($scope, $pattern.first);
	$second($scope, $pattern.second);
});
const $total = /*@__PURE__*/ _const(19, $input_a__OR__total);
const $first__OR__second = /*@__PURE__*/ _or_setup("c7", 23, ($scope) => _text($scope.h, $scope.v + $scope.w), 1, 5);
const $first = /*@__PURE__*/ _const(21, $first__OR__second);
const $second = /*@__PURE__*/ _const(22, $first__OR__second);
const $r$1 = _var_resume("c2", /*@__PURE__*/ _const(24, $input_a__OR__r));

// tags/wrap.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, 0, ($_) => $v);
const $m = /*@__PURE__*/ _const(7, ($scope) => _return($scope, $scope.h));
const $input_a__OR__v = /*@__PURE__*/ _or_setup("d1", 6, ($scope) => $m($scope, $scope.f + $scope.e), 1, 1);
const $v = _var_resume("d0", /*@__PURE__*/ _const(5, $input_a__OR__v));
const $input_a = /*@__PURE__*/ _const(4, ($scope) => {
	$dynamicTag($scope, $scope.e ? x_default : y_default, ($_) => ({
		p: $scope.e,
		q: "!"
	}));
	$input_a__OR__v($scope);
});

// template.marko
const $a__OR__r = /*@__PURE__*/ _or(7, ($scope) => _text($scope.e, $scope.g + $scope.f), 1, 3);
const $a = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => {
	$input_a$1($scope.b, $scope.f);
	$input_a($scope.c, $scope.f);
	$a__OR__r($scope);
}));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$a($scope, +$scope.f + 1);
}));
const $r = _var_resume("a0", /*@__PURE__*/ _const(6, $a__OR__r));
