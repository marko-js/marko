// template.marko
function handler() {
	console.log("native");
}
handler.p = true;
const $setup__script = _script("a1", ($scope) => {
	_on($scope.a, "click", handler);
	_portal_with($scope, "#a", (el) => _portal_on($scope, 0, el, "click", function() {
		console.log("portal");
	}), 1);
});
