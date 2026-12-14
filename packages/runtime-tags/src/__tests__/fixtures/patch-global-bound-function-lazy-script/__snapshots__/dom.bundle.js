// lazy.marko
const $theme2__script = _script_patch("a2 a", ($scope) => {
	globalThis.themeRuns = (globalThis.themeRuns || 0) + 1;
	console.log($scope.a());
});
const $theme = ($scope) => function() {
	return $scope.$.theme;
};
_bind_global("a0", $theme, "theme");
