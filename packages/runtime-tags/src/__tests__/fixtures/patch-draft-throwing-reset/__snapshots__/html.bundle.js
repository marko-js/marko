// template.marko
_shells({ a: "a !a3;D lD l ;<form><input></form><p> </p><button>change</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let title = input.title;
	const $changeFn = _resume_scoped(() => {
		title = "temporary";
	}, "a1", $scope0_id);
	let [change] = _action($scope0_id, "a2");
	_html(`<form><input${_attr_input_value($scope0_id, "a", title, _resume_scoped(function(next) {
		title = next;
		if (next === "start") throw new Error("reset");
	}, "a0", $scope0_id))}>${_el_mark($scope0_id, "a")}</form><p>${_text_mark($scope0_id, "b", title)}</p><button>change</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a3");
	_patch_write($scope0_id, "wi", $changeFn, 1);
	_patch_write($scope0_id, "wk", change, 1);
	_patch_let($scope0_id, "a4", title, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		g: title,
		i: $changeFn,
		k: change
	});
}, 1);
