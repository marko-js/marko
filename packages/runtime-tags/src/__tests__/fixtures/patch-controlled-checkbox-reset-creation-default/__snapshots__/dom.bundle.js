// template.marko
const $setup__script = _script("a1", ($scope) => _attr_input_checked_script($scope, "a"));
function $checkedChange(v) {
	console.log("change", v);
}
_resumed.a0 = $checkedChange;
