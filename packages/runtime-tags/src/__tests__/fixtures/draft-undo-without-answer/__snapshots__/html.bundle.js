// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let msg = `source ${n}`;
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "a0", $scope0_id);
	let [send] = _action($scope0_id, "a2");
	_html(`<form><input${_attr_input_value($scope0_id, "b", msg, _resume_scoped((_new_msg) => msg = _new_msg, "a1", $scope0_id))}>${_el_mark($scope0_id, "b")}<button>send</button></form>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "c", msg)}</p><button class=source>source</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		e: n,
		f: msg,
		h: $sendFn,
		j: send
	});
}, 1);
