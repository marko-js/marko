// template.marko
const $label2__script = _script_patch("a3 g", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log($scope.g());
});
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$scope.$.label = "client";
}));
const $label = ($scope) => function() {
	return $scope.$.label;
};
_bind_global("a0", $label, "label");
