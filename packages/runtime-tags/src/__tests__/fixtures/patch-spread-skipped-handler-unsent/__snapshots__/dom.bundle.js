// template.marko
const $attrs2__script = _script("a1", ($scope) => _attrs_script($scope, "a"));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	console.log("static");
}));
function $attrs() {
	console.log("spread");
}
_resumed.a0 = $attrs;
