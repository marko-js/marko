// template.marko
const $user = /*@__PURE__*/ _fill_let_change("a2", 6, ($scope) => {
	$user_name($scope, $scope.g?.name);
	$user_address($scope, $scope.g?.address);
});
const $user_name = /*@__PURE__*/ _const(8, ($scope) => _text($scope.a, $scope.i));
const $user_address = /*@__PURE__*/ _const(9, ($scope) => $user_address_city($scope, $scope.j?.city));
const $user_address_city = /*@__PURE__*/ _const(10, ($scope) => _text($scope.b, $scope.k));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$user($scope, {
		name: "Guest",
		address: { city: "" }
	});
}));
function $valueChange(next) {
	console.log(next);
}
_resumed.a0 = $valueChange;
