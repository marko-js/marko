// template.marko
const $if = /*@__PURE__*/ _if(1, "<form method=post><textarea name=text></textarea><button>Send</button></form>");
const $writing = /*@__PURE__*/ _fill_let("a2", 6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$writing($scope, true);
}));
