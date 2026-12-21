// template.marko
const $template = "<div></div>";
const $walks = " b";
const $setText2__script = _script("__tests__/template.marko/effect/setText#1", ($scope) => $scope.setText());
const $setText2 = /*@__PURE__*/ _const("setText", $setText2__script);
function $setup($scope) {
	$setText2($scope, $setText($scope));
}
const $setText = ($scope) => function(arg) {
	if (arg) {
		throw new Error(`Expected no argument to be passed, but received "${typeof arg}".`);
	}
	_debug_el_read($scope["#div/0"]).textContent = typeof arg;
};
_resumed["__tests__/template.marko/fn/$setText#0"] = $setText;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup);
