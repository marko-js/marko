// tags/counter.marko
const $template = "<button class=inc> </button>";
const $walks = " D l";
const $shared_content__count = /*@__PURE__*/ _let(0, ($scope) => _return($scope, $scope.a));
const $shared_content__setup__script = _script("b1", ($scope) => {
	console.log("mounted");
	onAbort($scope, 0, () => console.log("aborted"));
});
const $shared_content__setup = ($scope) => {
	$signalReset($scope, 0);
	_return_change($scope, $valueChange($scope));
	$shared_content__count($scope, 0);
	$shared_content__setup__script($scope);
};
const $shared = /*@__PURE__*/ _shared(2, "b2", ($_) => $count, 0, 0, $shared_content__setup);
const $count = _shared_var_resume("b3", /*@__PURE__*/ _const(4, ($scope) => _text($scope.b, $scope.e)), 2);
const $setup__script$1 = _script("b4", ($scope) => _on($scope.a, "click", function() {
	_var_change($scope["Ac"], +$scope.e + 1);
}));
function $setup($scope) {
	$shared($scope);
	$setup__script$1($scope);
}
const $valueChange = ($scope) => function(next) {
	$shared_content__count($scope, next);
};
_resumed.b0 = $valueChange;

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $show = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$show($scope, !$scope.d);
}));
