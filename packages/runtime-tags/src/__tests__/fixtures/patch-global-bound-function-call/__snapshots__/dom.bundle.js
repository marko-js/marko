// tags/holder.marko
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	console.log($scope.d.theme());
}));

// tags/shown.marko
const $theme__script = _script_patch("c0 e", ($scope) => {
	globalThis.lastTheme = $scope.e();
	console.log(globalThis.lastTheme);
});

// template.marko
const $placeholder_content = _content$1("a6", "waiting");
const $theme = ($scope) => function() {
	return $scope.$.theme;
};
_bind_global("a0", $theme, "theme");
