// template.marko
const $label2__script = _script_patch(_filled_id("a2 g"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log($scope.g());
});
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$scope.$.label = "client";
}));
const $label = _bind_global("a0", ($scope) => function() {
	return $scope.$.label;
}, "label");
