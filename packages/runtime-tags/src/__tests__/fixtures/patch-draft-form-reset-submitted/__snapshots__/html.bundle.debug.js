// template.marko
const $template = "<form method=POST action=/save><input name=note><button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p> </p>";
const $walks = "D lbD l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D lbD ;<form method=POST action=/save><input name=note><button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let note = input.note;
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "#input/0", note, _resume_scoped((_new_note) => note = _new_note, "__tests__/template.marko_0/valueChange", $scope0_id))} name=note>${_el_mark($scope0_id, "#input/0")}<button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p>${_text_mark($scope0_id, "#text/1", note)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_note#5/fill", note, 1, $scope0_reason, 0);
	_scope($scope0_id, { note }, "__tests__/template.marko", 0, {
		note: "1:8",
		"ControlledHandler:#input/0": ["valueChange"]
	});
}, 1);
