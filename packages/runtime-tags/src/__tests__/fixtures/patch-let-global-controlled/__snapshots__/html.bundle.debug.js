// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1; D ;<button> </button>" });
function $valueChange() {}
_resume("__tests__/template.marko/fn/$valueChange#0", $valueChange);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let count = $global$1.data.count;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#2", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	const $countChange = $valueChange || void 0;
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count, $countChange);
	_patch_bind($scope0_id, "PatchWrite:TagVariableChange:count", $countChange);
	_scope($scope0_id, {
		count,
		"TagVariableChange:count": $countChange
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		"TagVariableChange:count": ["countChange", "1:6"]
	});
}, 1);
