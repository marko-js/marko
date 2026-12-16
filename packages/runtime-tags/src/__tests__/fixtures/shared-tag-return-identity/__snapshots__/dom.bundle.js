// tags/cell.marko
const $shared_content__setup = ($scope) => _return($scope, {});
const $shared = /*@__PURE__*/ _shared(0, "b0", ($_) => $cell, 0, 0, $shared_content__setup);
const $cell = _shared_var_resume("b1", /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c)), 0);
const $setup = $shared;

// template.marko
const $if_content__first__OR__second = /*@__PURE__*/ _or(4, ($scope) => _text($scope.c, $scope._.f === $scope.d ? "same" : "different"), 1, 1);
const $if_content__first = /*@__PURE__*/ _if_closure(3, 0, $if_content__first__OR__second);
const $if_content__setup = ($scope) => {
	$if_content__first._($scope);
	$setup($scope.a);
	_var($scope, 0, $if_content__second);
};
const $if_content__second = /*@__PURE__*/ _const(3, $if_content__first__OR__second);
const $if = /*@__PURE__*/ _if(3, /*@__PURE__*/ ((_w0) => `${_w0}<output> </output>`)(""), /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)(""), $if_content__setup);
const $show = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$show($scope, true);
}));
