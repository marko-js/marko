// lazy.marko
const $theme2__script = _script_patch("a2 a", ($scope) => {
	globalThis.themeRuns = (globalThis.themeRuns || 0) + 1;
	console.log($scope.a());
});
const $theme = _bind_global("a0", ($scope) => function() {
	return $scope.$.theme;
}, "theme");
