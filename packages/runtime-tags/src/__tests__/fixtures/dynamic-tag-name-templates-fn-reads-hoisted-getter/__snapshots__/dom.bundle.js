// tags/child.marko
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d();
}));

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = /*@__PURE__*/ _hoist(0, "Aa");
const $onPress = ($scope) => function() {
	show($el_getter($scope));
};
_resumed.a0 = $onPress;
