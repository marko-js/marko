// template.marko
const $template = "<div id=foo></div>";
const $walks = "b";
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	{
		const el = document.getElementById("foo");
		el.innerHTML = "foo";
		onAbort($scope, 0, () => el.innerHTML = "");
	}
});
function $setup($scope) {
	$signalReset($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
