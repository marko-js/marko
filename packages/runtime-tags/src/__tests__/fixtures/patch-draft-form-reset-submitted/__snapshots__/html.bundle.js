// template.marko
_shells({ a: "a !a1;D lbD ;<form method=POST action=/save><input name=note><button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let note = input.note;
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "a", note, _resume_scoped((_new_note) => note = _new_note, "a0", $scope0_id))} name=note>${_el_mark($scope0_id, "a")}<button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p>${_text_mark($scope0_id, "b", note)}</p>`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", note, 1, $scope0_reason, 0);
	_scope($scope0_id, { f: note });
}, 1);
