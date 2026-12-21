// tags/probe.marko
const $settled = _let(5, ($scope) => _text($scope.b, $scope.f ? "settled" : "pending"));
const $input_promise__script = _script_patch(_filled_id("b0 e"), ($scope) => {
	$scope.a;
	$scope.e.then(() => {
		$settled($scope, true);
	});
});

// template.marko
const $placeholder_content = _content$1("a2", "<span class=loading>...</span>");
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
