// tags/child.marko
const $pattern2 = _action(/*@__PURE__*/ _let(5, ($scope) => $fromParent($scope, $scope.f[0])), ($scope) => $scope.e, 0, "b0");
const $fromParentFn2 = /*@__PURE__*/ _const(4, ($scope) => $pattern2($scope, $scope.e));
const $input_onDo = $fromParentFn2;
const $fromParent = /*@__PURE__*/ _const(6);
const $setup__script$1 = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$scope.g("d");
}));

// template.marko
const $if_content2__$pattern = _action(/*@__PURE__*/ _let(1, ($scope) => $if_content2__fromParentSection($scope, $scope.b[0])), ($scope) => $scope._.l, 0, "a4");
const $if_content2__handlerB = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content2__$pattern($scope, $scope._.l));
const $if_content2__setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$scope.c("s");
}));
const $if_content2__fromParentSection = /*@__PURE__*/ _const(2);
const $if_content__$pattern = _action(/*@__PURE__*/ _let(1, ($scope) => $if_content__created($scope, $scope.b[0])), ($scope) => $scope._.k, 0, "a6");
const $if_content__handlerA = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__$pattern($scope, $scope._.k));
const $if_content__setup__script = _script("a7", ($scope) => _on($scope.a, "click", function() {
	$scope.c("n");
}));
const $if_content__setup = ($scope) => {
	$if_content__handlerA._($scope);
	$if_content__setup__script($scope);
};
const $if_content__created = /*@__PURE__*/ _const(2);
const $pattern6 = _action(/*@__PURE__*/ _let(16, ($scope) => $picked($scope, $scope.q[0])), ($scope) => $scope.p, 0, "a3");
const $pickedFn2 = /*@__PURE__*/ _const(15, ($scope) => $pattern6($scope, $scope.p));
const $which__OR__handlerA__OR__handlerB = /*@__PURE__*/ _or(12, ($scope) => $pickedFn2($scope, $scope.j ? $scope.k : $scope.l), 2);
const $handlerA2 = /*@__PURE__*/ _const(10, ($scope) => {
	$input_onDo($scope.d, $scope.k);
	$handlerA3($scope, $scope.k);
	$which__OR__handlerA__OR__handlerB($scope);
	$if_content__handlerA($scope);
});
const $handlerB2 = /*@__PURE__*/ _const(11, ($scope) => {
	$which__OR__handlerA__OR__handlerB($scope);
	$if_content2__handlerB($scope);
});
const $log = /*@__PURE__*/ _let(8, ($scope) => {
	_text($scope.e, $scope.i.join(", "));
	$handlerA2($scope, $handlerA($scope));
	$handlerB2($scope, $handlerB($scope));
});
const $which = /*@__PURE__*/ _let(9, $which__OR__handlerA__OR__handlerB);
const $if2 = /*@__PURE__*/ _if(1, "<button class=created>created</button>", " ", $if_content__setup);
const $show = /*@__PURE__*/ _let(18, ($scope) => $if2($scope, $scope.s ? 0 : 1));
const $setup__script = _script("a8", ($scope) => {
	_on($scope.c, "click", function() {
		$show($scope, true);
	});
	_on($scope.f, "click", function() {
		$scope.o("c");
	});
	_on($scope.g, "click", function() {
		$scope.r("p");
	});
	_on($scope.h, "click", function() {
		$which($scope, !$scope.j);
	});
});
const $pattern5 = _action(/*@__PURE__*/ _let(13, ($scope) => $fromConst($scope, $scope.n[0])), ($scope) => $scope.k, 0, "a2");
const $handlerA3 = ($scope) => $pattern5($scope, $scope.k);
const $fromConst = /*@__PURE__*/ _const(14);
const $picked = /*@__PURE__*/ _const(17);
const $handlerA = ($scope) => (x) => {
	$log($scope, [...$scope.i, `a ${x}`]);
};
const $handlerB = ($scope) => (x) => {
	$log($scope, [...$scope.i, `b ${x}`]);
};
_resumed.a0 = $handlerA;
_resumed.a1 = $handlerB;
