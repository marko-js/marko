// template.marko
const $template = "<form><input></form><p> </p><button>change</button>";
const $walks = "D lD l b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D lD l ;<form><input></form><p> </p><button>change</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let title = input.title;
	const $changeFn = _resume_scoped(() => {
		title = "temporary";
	}, "__tests__/template.marko_0/changeFn2", $scope0_id);
	let [change] = _action($scope0_id, "__tests__/template.marko_0_$pattern#9/action");
	_html(`<form><input${_attr_input_value($scope0_id, "#input/0", title, _resume_scoped(function(next) {
		title = next;
		if (next === "start") throw new Error("reset");
	}, "__tests__/template.marko_0/valueChange", $scope0_id))}>${_el_mark($scope0_id, "#input/0")}</form><p>${_text_mark($scope0_id, "#text/1", title)}</p><button>change</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_write($scope0_id, "PatchWrite:$changeFn", $changeFn, 1);
	_patch_write($scope0_id, "PatchWrite:change", change, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_title#6/fill", title, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		title,
		$changeFn,
		change
	}, "__tests__/template.marko", 0, {
		title: "1:8",
		$changeFn: 0,
		change: "9:10",
		"ControlledHandler:#input/0": ["valueChange", "3:22"]
	});
}, 1);
