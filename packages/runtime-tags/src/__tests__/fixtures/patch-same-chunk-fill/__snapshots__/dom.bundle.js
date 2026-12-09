// tags/probe.marko
const $settled = _let(5, ($scope) => _text($scope.b, $scope.f ? "settled" : "pending"));
const $input_promise__script = _script_patch("b0 e", ($scope) => {
	$scope.a;
	$scope.e.then(() => {
		$settled($scope, true);
	});
});

// template.marko
const $placeholder_content = _content$1("a1", "<span class=loading>...</span>");
const $count = /*@__PURE__*/ _fill_let("a3", 7, ($scope) => _text($scope.b, $scope.h));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
