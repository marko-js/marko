// tags/child.marko
const $template = "<div></div>";
const $input_color__script = _script_patch(_filled_id("b0 d"), ($scope) => {
	$signalReset($scope, 0);
	console.log("mounted", $scope.d);
	onAbort($scope, 0, () => console.log("destroyed", $scope.d));
});
const $input_color = /*@__PURE__*/ _const(3, ($scope) => {
	_attr_class($scope.a, $scope.d);
	$input_color__script($scope);
});

// template.marko
const $if_content__setup = ($scope) => $input_color($scope.a, "red");
const $if = /*@__PURE__*/ _if(1, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $show = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.c);
}));
