// template.marko
const $setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "a"));
function $valueChange(v) {
	console.log("change", v);
}
_resumed.a0 = $valueChange;
